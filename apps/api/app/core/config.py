from functools import lru_cache

from pydantic import SecretStr
from pydantic_settings import BaseSettings, SettingsConfigDict
from sqlalchemy import URL


class Settings(BaseSettings):
    """Configuração lida do ambiente. Campo sem valor padrão é obrigatório."""

    # O .env fica na raiz do monorepo e só é usado ao rodar fora do Docker, a
    # partir de apps/api. Variáveis de ambiente têm prioridade sobre ele.
    model_config = SettingsConfigDict(
        env_file="../../.env",
        extra="ignore",
        # Sem isto, o erro de validação imprime os valores, inclusive a senha.
        hide_input_in_errors=True,
    )

    postgres_user: str
    postgres_password: SecretStr
    postgres_db: str
    postgres_host: str = "localhost"
    postgres_port: int = 5432

    @property
    def database_url(self) -> URL:
        # URL.create escapa caracteres especiais da senha.
        return URL.create(
            drivername="postgresql+psycopg",
            username=self.postgres_user,
            password=self.postgres_password.get_secret_value(),
            host=self.postgres_host,
            port=self.postgres_port,
            database=self.postgres_db,
        )


@lru_cache
def get_settings() -> Settings:
    """Lê o ambiente uma única vez e reaproveita o resultado."""
    return Settings()
