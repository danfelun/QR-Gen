# QR Académico

Pequeña aplicación web estática para generar códigos QR de uso académico y apoyar actividades rápidas en clase.

## Funcionalidades

- Generador de códigos QR personalizables.
- Descarga del QR en formato PNG.
- Copia rápida del enlace de destino.
- Sorteador de participación para estudiantes, grupos o turnos.
- Temporizador de actividad para ejercicios, encuestas o trabajo colaborativo.
- Despliegue mediante Docker Compose con Nginx.

## Requisitos

- Docker
- Docker Compose

## Ejecución local

```bash
docker compose up -d --build
```

Luego abre:

```text
http://localhost:8080
```

## Detener el servicio

```bash
docker compose down
```

## Estructura del proyecto

```text
qr-academico/
├── Dockerfile
├── docker-compose.yml
├── index.html
├── index_original.html
├── .gitignore
└── README.md
```

## Publicación en GitHub

```bash
git init
git add .
git commit -m "Initial commit: QR academico"
git branch -M main
git remote add origin https://github.com/USUARIO/qr-academico.git
git push -u origin main
```

## Nota técnica

La aplicación usa Tailwind CSS y QRCode.js desde CDN. Para un entorno sin internet, se recomienda descargar esas dependencias y servirlas localmente desde una carpeta `assets/`.
