# To-Do List Full Stack (React + Node.js + Express)

Proyecto didáctico para enseñar fundamentos de **frontend con React** y **backend con Express** usando una API REST y persistencia en memoria.

## Estructura

```text
/server
/client
README.md
```

## Requisitos

- Node.js >= 18
- npm

## Puertos

- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`

## 1) Ejecutar backend

```bash
cd server
npm i
npm run dev
```

Servidor en `http://localhost:4000`.

## 2) Ejecutar frontend

En otra terminal:

```bash
cd client
npm i
npm run dev
```

App en `http://localhost:5173`.

---

## API REST

Base URL: `http://localhost:4000/api/todos`

### Modelo

```json
{
  "id": "string",
  "text": "string",
  "completed": false,
  "createdAt": "2026-01-01T12:00:00.000Z"
}
```

### Endpoints

- `GET /api/todos`
- `POST /api/todos` body: `{ "text": "..." }`
- `PUT /api/todos/:id` body: `{ "text": "...", "completed": true }`
- `PATCH /api/todos/:id` body: `{ "completed": true }`
- `DELETE /api/todos/:id`

### Errores JSON (formato consistente)

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Error de validación.",
    "details": {
      "text": "El campo \"text\" es requerido."
    }
  }
}
```

## Ejemplos con curl

### Obtener tareas

```bash
curl -X GET http://localhost:4000/api/todos
```

### Crear tarea

```bash
curl -X POST http://localhost:4000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"text":"Aprender useEffect"}'
```

### Actualizar completamente (PUT)

```bash
curl -X PUT http://localhost:4000/api/todos/<id> \
  -H "Content-Type: application/json" \
  -d '{"text":"Aprender CRUD","completed":false}'
```

### Actualizar parcialmente (PATCH)

```bash
curl -X PATCH http://localhost:4000/api/todos/<id> \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

### Eliminar

```bash
curl -X DELETE http://localhost:4000/api/todos/<id>
```

## Contenidos didácticos cubiertos

### React

- `useState` y `useEffect`
- Formularios controlados
- Renderizado condicional (`loading`, `error`, estado vacío)
- Listas (`map`) y keys
- Filtros en cliente (Todas/Activas/Completadas)
- Búsqueda por texto
- Contadores (total, activas, completadas)

### Node.js + Express

- CRUD REST completo
- Validaciones de entrada
- Manejo de errores con middleware centralizado
- Logging básico de requests
- CORS para frontend local
- Persistencia en memoria con seeds de ejemplo (3 tareas)

## Variables de entorno

No se requieren variables de entorno para este MVP.
