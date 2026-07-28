# syntax=docker/dockerfile:1

# ---------- base: wspólne zależności ----------
FROM node:20-alpine AS base
WORKDIR /app
COPY package.json ./
RUN npm install
COPY . .

# ---------- dev: serwer Vite z hot-reload ----------
FROM base AS dev
EXPOSE 5173
CMD ["npm", "run", "dev"]

# ---------- build: statyczny bundle produkcyjny ----------
FROM base AS build
RUN npm run build

# ---------- prod: nginx serwujący gotowe pliki ----------
FROM nginx:1.27-alpine AS prod
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
