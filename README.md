# Tagliando

Gestão de manutenção de frota de caminhões. *Tagliando* é como se chama, em italiano, a revisão periódica do veículo. Projeto de estudo e portfólio: React + Vite, FastAPI e PostgreSQL.

## Como rodar

Requer Docker com Compose.

```bash
cp .env.example .env
docker compose up --build
```

- Web: http://localhost:5173
- API: http://localhost:8000/docs

## Estrutura

- `apps/api`: FastAPI (`uv run pytest`, `uv run ruff check .`)
- `apps/web`: React em Feature-Sliced Design (`npm run lint`, `npm run build`)
