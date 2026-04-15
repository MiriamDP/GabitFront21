FROM node:22

WORKDIR /app

# Instalamos Angular CLI 16 globalmente
RUN npm install -g @angular/cli@21.1

# Copiamos package.json y package-lock.json si es necesario
COPY package*.json ./

# Exponemos el puerto por defecto de Angular
EXPOSE 4200

# Comando por defecto al iniciar el contenedor
#CMD ["ng", "version"]
