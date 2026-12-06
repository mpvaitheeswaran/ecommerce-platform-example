FROM node:26-alpine AS build
WORKDIR /repo
COPY . .
RUN npm ci && npm run build -w apps/mfe-storefront

FROM nginx:alpine
COPY --from=build /repo/apps/mfe-storefront/dist /usr/share/nginx/html
COPY apps/mfe-storefront/nginx.conf /etc/nginx/conf.d/default.conf
