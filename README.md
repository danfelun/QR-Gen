# QR Académico

Aplicación web ligera para apoyar actividades académicas desde el navegador.

## Funcionalidades

- Generador de códigos QR con URL editable, etiqueta y selección de color.
- Descarga del QR como PNG.
- Copia del enlace al portapapeles.
- Sorteador de estudiantes, grupos o turnos.
- Temporizador de actividades.
- Interfaz responsive sin dependencia de Tailwind CSS.
- Despliegue mediante Docker Compose y Nginx.

## Cambio principal de esta versión

La versión anterior cargaba Tailwind CSS desde `cdn.tailwindcss.com`. Si ese recurso no podía descargarse, el sitio quedaba sin estilos. Esta versión elimina Tailwind y sirve todo el CSS de la interfaz directamente desde el contenedor mediante `assets/styles.css`.

QRCode.js continúa referenciado desde cdnjs. La interfaz seguirá cargando aunque la librería no esté disponible y mostrará una advertencia en el generador QR. Si se requiere operación 100 % aislada de Internet, puede descargarse `qrcode.min.js` dentro de `assets/` y sustituirse la referencia del `<script>` en `index.html`.

## Estructura

```text
qr-academico/
├── assets/
│   ├── app.js
│   └── styles.css
├── .dockerignore
├── .gitignore
├── Dockerfile
├── docker-compose.yml
├── index.html
├── nginx.conf
└── README.md
```

## Ejecutar

```bash
docker compose up -d --build
```

Abrir:

```text
http://localhost:8080
```

## Revisar estado

```bash
docker compose ps
```

## Detener

```bash
docker compose down
```

## Forzar reconstrucción después de cambios

```bash
docker compose down
docker compose build --no-cache
docker compose up -d
```

También puede ser necesario hacer una recarga forzada del navegador con `Ctrl + Shift + R`.
