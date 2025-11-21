# --- Etapa 1: Build ---
FROM node:20-alpine AS builder

WORKDIR /app

# Instalar dependencias
COPY package*.json ./
RUN npm install

# Copiar el resto del proyecto
COPY . .

# Generar build de producción
RUN npm run build


# --- Etapa 2: Servidor estático con nginx ---
FROM nginx:1.25-alpine

# Copiar el build generado por Vite → /usr/share/nginx/html
COPY --from=builder /app/dist /usr/share/nginx/html

# Copiar configuración personalizada para React Router
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 5173

CMD ["nginx", "-g", "daemon off;"]
