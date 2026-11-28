FROM nginx:1.27-alpine

COPY nginx.conf.template /etc/nginx/templates/default.conf.template
COPY index.html styles.css app.js /usr/share/nginx/html/

ENV NGINX_RESOLVER=10.0.0.10
ENV BACKEND_UPSTREAM=backend-service.default.svc.cluster.local:8082

EXPOSE 80
