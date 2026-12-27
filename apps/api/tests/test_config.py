import pytest
from pydantic import ValidationError

from app.core.config import Settings

DB_VARS = {
    "POSTGRES_USER": "user",
    "POSTGRES_PASSWORD": "p@ss/word",
    "POSTGRES_DB": "tagliando",
    "POSTGRES_HOST": "db",
}


def test_database_url_uses_environment(monkeypatch: pytest.MonkeyPatch) -> None:
    for name, value in DB_VARS.items():
        monkeypatch.setenv(name, value)

    url = Settings(_env_file=None).database_url

    assert url.host == "db"
    assert url.database == "tagliando"
    # Caracteres especiais na senha não podem quebrar a URL.
    assert url.password == "p@ss/word"
    assert "p%40ss%2Fword" in url.render_as_string(hide_password=False)


def test_missing_variable_is_rejected(monkeypatch: pytest.MonkeyPatch) -> None:
    for name in DB_VARS:
        monkeypatch.delenv(name, raising=False)

    with pytest.raises(ValidationError, match="postgres_password"):
        Settings(_env_file=None)


def test_password_is_not_printed(monkeypatch: pytest.MonkeyPatch) -> None:
    for name, value in DB_VARS.items():
        monkeypatch.setenv(name, value)

    assert "p@ss/word" not in repr(Settings(_env_file=None))


def test_validation_error_does_not_leak_password(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    monkeypatch.setenv("POSTGRES_PASSWORD", "p@ss/word")
    monkeypatch.delenv("POSTGRES_USER", raising=False)

    with pytest.raises(ValidationError) as error:
        Settings(_env_file=None)

    assert "p@ss/word" not in str(error.value)
