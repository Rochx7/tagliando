FROM node:22-slim

ENV NODE_ENV=production
# No container, a API precisa aceitar conexões de fora dele.
ENV HOST=0.0.0.0

WORKDIR /app

# Dependências antes do código: o Docker reaproveita o cache enquanto elas não mudam.
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

COPY src ./src
COPY migrations ./migrations

USER node
EXPOSE 8000
# O Node executa o TypeScript direto. Sem npm no meio, ele recebe o sinal de parada.
CMD ["node", "src/server.ts"]
