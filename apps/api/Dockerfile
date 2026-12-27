FROM python:3.13-slim

COPY --from=ghcr.io/astral-sh/uv:0.14 /uv /bin/uv

WORKDIR /app

# Dependências antes do código: o Docker reaproveita o cache enquanto elas não mudam.
COPY pyproject.toml uv.lock ./
RUN uv sync --locked --no-dev

COPY app ./app

EXPOSE 8000
CMD [".venv/bin/uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
