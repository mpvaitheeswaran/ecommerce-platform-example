FROM node:26-alpine AS build
WORKDIR /repo
COPY . .
RUN npm ci && npm run build -w apps/mfe-seller

FROM nginx:alpine
COPY --from=build /repo/apps/mfe-seller/dist/mfe-seller/browser /usr/share/nginx/html
COPY apps/mfe-seller/nginx.conf /etc/nginx/conf.d/default.conf
