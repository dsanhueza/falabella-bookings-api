<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest


## Falabella Bookings API

API REST desarrollada con NestJS, TypeORM y PostgreSQL para la gestión de Booking Requests.

## Tecnologías

- NestJS 11
- TypeScript
- PostgreSQL
- TypeORM
- Jest
- Docker
- Variables de entorno

## Configurar Proyecto

Crear un archivo .env en la raíz del proyecto:

- PORT=3000
- DB_HOST=localhost
- DB_PORT=5432
- DB_NAME=bookings_db
- DB_USER=postgres
- DB_PASSWORD=admin

## Instalación

```bash
$ npm install
```

## Ejecución local

```bash
$ npm run start:dev
```

La API quedará disponible en:
http://localhost:3000

## Docker

Para levantar la aplicación y PostgreSQL:

```bash
$ docker compose up --build
```

Para detener los contenedores:

```bash
$ docker compose down
```

Para eliminar contenedores y volumen de base de datos:

```bash
$ docker compose down -v
```

## Health Check

GET /health

## Endpoints

- POST   /api/bookings
- GET    /api/bookings
- GET    /api/bookings/:id
- PATCH  /api/bookings/:id
- PATCH  /api/bookings/:id/status
- DELETE /api/bookings/:id

## Postman

Se incluye una colección Postman con todos los endpoints del proyecto.

Variable de entorno utilizada en postman:

{{host}} = http://localhost:3000

## Datos de prueba

Se incluye el archivo:

sql/schema.sql

con registros de Suppliers para pruebas manuales.

## Tests

Ejecutar todos los tests:

```bash
$ npm run test
```

Ejecutar tests en modo watch:

```bash
$ npm run test:watch
```

Generar coverage:

```bash
$ npm run test:cov
```

















