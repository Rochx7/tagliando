from collections.abc import Iterator
from typing import Annotated

from fastapi import Depends
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker

from app.core.config import get_settings

# pool_pre_ping testa a conexão antes de usá-la; evita erro após o banco reiniciar.
engine = create_engine(get_settings().database_url, pool_pre_ping=True)

SessionLocal = sessionmaker(bind=engine)


def get_db() -> Iterator[Session]:
    """Entrega uma sessão por requisição e a fecha no final, mesmo com erro."""
    with SessionLocal() as session:
        yield session


# Uso nas rotas: `def rota(db: DbSession)`.
DbSession = Annotated[Session, Depends(get_db)]
