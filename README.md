# Backend III

Este es el proyecto del curso Backend III.

## Instalación (Local)

1.  Clonar el repositorio.
2.  Ejecutar `npm install` para instalar las dependencias.

## Ejecución (Local)

Ejecutar `npm start` para iniciar el servidor.

---

## 🚀 Ejecución con Docker

Esta imagen está disponible públicamente en Docker Hub.

**Enlace de la Imagen:**
[https://hub.docker.com/r/viicenteibar/backend3-final](https://hub.docker.com/r/viicenteibar/backend3-final)

### Cómo ejecutar el contenedor

1.  **Pull de la imagen:**
    ```bash
    docker pull viicenteibar/backend3-final
    ```

2.  **Preparar variables de entorno:**
    Crea un archivo `.env` en tu máquina con las variables necesarias (como `MONGO_URL`, `PORT`, etc.).

3.  **Ejecutar el contenedor:**
    Este comando ejecuta el contenedor, mapea el puerto `8080` de tu máquina al `8080` del contenedor, y le pasa tus variables de entorno.

    ```bash
    docker run -d -p 8080:8080 --env-file ./.env --name mi-backend-app viicenteibar/backend3-final
    ```
    * `-d`: Corre en segundo plano.
    * `-p 8080:8080`: Mapea los puertos (`LOCAL:CONTENEDOR`).
    * `--env-file ./.env`: Carga tus variables de entorno.
    * `--name mi-backend-app`: Le da un nombre fácil de recordar.

La aplicación estará disponible en `http://localhost:8080`.