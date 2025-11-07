# Usa una imagen base ligera de Node.js (v18 es una buena LTS)
FROM node:18-alpine

# Establece el directorio de trabajo DENTRO del contenedor
WORKDIR /usr/src/app

# Copia SÓLO los package.json para aprovechar el caché de Docker
COPY package.json package-lock.json ./

# Instala las dependencias (sólo las de producción)
RUN npm install --omit=dev

# Ahora sí, copia el resto del código fuente de tu proyecto
COPY . .

# Expone el puerto en el que corre tu app (sé que usas 8080)
EXPOSE 8080

# El comando para iniciar la aplicación cuando el contenedor arranque
CMD [ "npm", "start" ]