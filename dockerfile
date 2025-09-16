ARG NODE_VERSION=24
# Build stage
FROM node:${NODE_VERSION}-slim AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ENV NODE_ENV="production"
RUN npm run build-only

# run stage
FROM  nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD [ "nginx", "-g", "daemon off;" ]