FROM node:22-slim

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .

EXPOSE 5173
# Servidor de desenvolvimento. O build estático de produção entra na fatia 3 (deploy).
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
