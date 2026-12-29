# Tagliando

[![CI](https://github.com/Rochx7/tagliando/actions/workflows/ci.yml/badge.svg)](https://github.com/Rochx7/tagliando/actions/workflows/ci.yml)

Gestão de manutenção de frota para pequenas transportadoras: **saber quais caminhões precisam de atenção**. *Tagliando* é como se chama, em italiano, a revisão periódica do veículo.

Projeto fullstack de ponta a ponta, construído para aprofundar **backend em Node.js, CI/CD e infraestrutura** a partir de uma base de mais de 5 anos em frontend.

> **Estado atual:** fundação concluída (API, web, ambiente em containers e CI). As funcionalidades de produto estão em desenvolvimento, veja o [roadmap](#roadmap).

## A ideia central

Os registros se conectam: ao atualizar a quilometragem de um caminhão, o status das manutenções dele é recalculado (em dia, próxima ou vencida), e cada alerta explica a regra que o gerou.

## Arquitetura

```mermaid
flowchart LR
  B[Navegador] --> W["Web<br/>React + Vite"]
  W -- "/api (proxy)" --> A["API<br/>Fastify"]
  A --> D[(PostgreSQL)]
```

| Camada | Tecnologias |
|---|---|
| Web | React 19, Vite, TypeScript |
| API | Node.js 22, Fastify, TypeScript, Zod, Drizzle |
| Banco | PostgreSQL 18 |
| Infra | Docker, Docker Compose |
| Qualidade | Vitest, ESLint, Steiger, GitHub Actions |

## Decisões e por quê

| Decisão | Por quê | O custo que aceitei |
|---|---|---|
| **Regra de negócio só na API** | Fonte única da verdade, testável sem interface | Contrato a manter entre web e API |
| **Monorepo e monólito modular** | Transações simples e um só pipeline; microsserviços resolveriam um problema que não existe aqui | Fronteiras entre módulos dependem de disciplina |
| **Fastify, no lugar do FastAPI do início** | TypeScript de ponta a ponta: uma linguagem e um só conjunto de ferramentas na web e na API | Reescrever a fundação da API; Python sai do projeto |
| **Drizzle, com migrations em SQL** | Fica perto do SQL, e cada mudança no banco é revisada como SQL puro | Sem comando para desfazer: a correção é uma migration nova |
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

Em outro terminal, crie as tabelas (repita quando houver migration nova):

```bash
docker compose exec api node src/core/migrate.ts
```

- Web: http://localhost:5173
- Documentação da API: http://localhost:8000/docs

### Testes e lint

Os testes da API usam um Postgres real, em um banco próprio (`tagliando_test`) recriado a cada execução. Deixe o banco no ar:

```bash
docker compose up -d db
```

```bash
cd apps/api && npm ci && npm run lint && npm run typecheck && npm test
```

```bash
cd apps/web && npm ci && npm run lint && npm run build
```

## Estrutura

```text
apps/
  api/    Fastify, um módulo por domínio
          migrations/ guarda o SQL de cada mudança no banco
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
