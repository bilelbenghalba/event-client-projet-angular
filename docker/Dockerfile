# Stage 1: Build Angular 14 (Nesta3mlou Node 16 alpine bech maykounich famma machakel)
FROM node:16-alpine AS build

WORKDIR /app

# Copier package.json
COPY package*.json ./

# Installer les dépendances (nesta3mlou --legacy-peer-deps 3la khater Angular 14 w Node)
RUN npm install --legacy-peer-deps

# Copier le reste du code
COPY . .

# Build el projet
RUN npm run build --prod

# Etape Nginx
FROM nginx:alpine
COPY --from=build /app/dist/event-frontend-angular /usr/share/nginx/html

# Houni lazem t9ollou dkhel l'dossier docker bech tal9a nginx
COPY docker/nginx/default.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
