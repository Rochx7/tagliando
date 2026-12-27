# Tagliando

[![CI](https://github.com/Rochx7/tagliando/actions/workflows/ci.yml/badge.svg)](https://github.com/Rochx7/tagliando/actions/workflows/ci.yml)

Gestão de manutenção de frota para pequenas transportadoras: **saber quais caminhões precisam de atenção**. *Tagliando* é como se chama, em italiano, a revisão periódica do veículo.

Projeto fullstack de ponta a ponta, construído para aprofundar **backend em Python, CI/CD e infraestrutura** a partir de uma base de mais de 5 anos em frontend.

> **Estado atual:** fundação concluída (API, web, ambiente em containers e CI). As funcionalidades de produto estão em desenvolvimento, veja o [roadmap](#roadmap).

## A ideia central

Os registros se conectam: ao atualizar a quilometragem de um caminhão, o status das manutenções dele é recalculado (em dia, próxima ou vencida), e cada alerta explica a regra que o gerou.

## Arquitetura

```mermaid
flowchart LR
  B[Navegador] --> W["Web<br/>React + Vite"]
  W -- "/api (proxy)" --> A["API<br/>FastAPI"]
  A -. "em breve" .-> D[(PostgreSQL)]
```

| Camada | Tecnologias |
|---|---|
| Web | React 19, Vite, TypeScript |
| API | Python 3.13, FastAPI |
| Banco | PostgreSQL 18 |
| Infra | Docker, Docker Compose |
| Qualidade | pytest, ruff, ESLint, Steiger, GitHub Actions |

## Decisões e por quê

| Decisão | Por quê | O custo que aceitei |
|---|---|---|
| **Regra de negócio só na API** | Fonte única da verdade, testável sem interface | Contrato a manter entre web e API |
| **Monorepo e monólito modular** | Transações simples e um só pipeline; microsserviços resolveriam um problema que não existe aqui | Fronteiras entre módulos dependem de disciplina |
| **React + Vite, sem Next.js** | Painel autenticado não precisa de SSR | Sem renderização no servidor |
| **Feature-Sliced Design** | Cada camada só depende das de baixo, o que limita o acoplamento | Mais estrutura que o necessário no começo |
| **UI própria: Base UI + Tailwind** (a partir das primeiras telas) | Comportamento acessível pronto, visual totalmente nosso | Todo o estilo é por nossa conta |
| **PostGIS adiado** | Não há dado geográfico ainda | Trocar a imagem do banco no futuro |
| **Fatias verticais, CI desde o início** | Sempre há uma versão funcionando e verificada | Infraestrutura cresce aos poucos |

## Princípios de engenharia

- **Entregas pequenas e completas:** cada fatia atravessa banco, API, interface, testes e CI.
- **Padrões verificados por máquina:** o CI barra erro de lint, teste quebrado, exportação sem TSDoc e import que viola as camadas.
- **Ambiente reproduzível:** um comando sobe tudo.
- **Segredos fora do repositório:** só o `.env.example` é versionado.
- **Menor permissão:** o CI tem acesso somente de leitura e as portas dos containers só são publicadas em `127.0.0.1`.

## Como rodar

Requer Docker com Compose.

```bash
cp .env.example .env
docker compose up --build
```

- Web: http://localhost:5173
- Documentação da API: http://localhost:8000/docs

### Testes e lint

```bash
cd apps/api && uv sync && uv run ruff check . && uv run pytest
```

```bash
cd apps/web && npm ci && npm run lint && npm run build
```

## Estrutura

```text
apps/
  api/    FastAPI
  web/    React em Feature-Sliced Design
          app → pages → widgets → features → entities → shared
compose.yaml
.github/workflows/ci.yml
```

## Roadmap

- [x] Fundação: monorepo, containers, testes e CI
- [ ] Autenticação com isolamento de dados por usuário
- [ ] Veículos, com histórico protegido de quilometragem
- [ ] Primeiro deploy
- [ ] Manutenção por quilometragem, com alertas explicáveis
- [ ] Painel de pendências
- [ ] Depois do MVP: documentos, combustível, viagens com mapa, AWS e Terraform
