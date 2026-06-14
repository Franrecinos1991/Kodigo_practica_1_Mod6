Aquí tienes un archivo `README.md` completo y listo para usar en tu proyecto:

```markdown
# API REST - Gestión de Estudiantes

API sencilla para gestionar una lista de estudiantes con operaciones CRUD (Crear, Leer, Actualizar, Eliminar). Los datos se almacenan en memoria mientras el servidor esté corriendo.

## 🚀 Tecnologías

- Node.js
- Express
- dotenv

## 📦 Instalación

1. Clona o descarga el proyecto en tu computadora.
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta el siguiente comando para instalar las dependencias:

```bash
npm install
```

## ▶️ Uso

### Modo desarrollo (con recarga automática)

```bash
npm run dev
```

### Modo producción

```bash
node index.js
```

El servidor se ejecutará en `http://localhost:3000` (a menos que configures otro puerto en el archivo `.env`).

## ⚙️ Variables de entorno

Crea un archivo `.env` en la raíz del proyecto (opcional):

```env
PORT=4000
```

Si no defines `PORT`, el servidor usará el puerto 3000 por defecto.

## 📚 Endpoints

| Método | Ruta                     | Descripción                          |
|--------|--------------------------|--------------------------------------|
| GET    | `/api/estudiantes`       | Obtener todos los estudiantes        |
| GET    | `/api/estudiantes/:id`   | Obtener un estudiante por su ID      |
| POST   | `/api/estudiantes`       | Crear un nuevo estudiante            |
| PUT    | `/api/estudiantes/:id`   | Actualizar completamente un estudiante |
| DELETE | `/api/estudiantes/:id`   | Eliminar un estudiante               |

## 📥 Ejemplos de peticiones

### GET – Obtener todos los estudiantes

```bash
curl http://localhost:3000/api/estudiantes
```

**Respuesta** (ejemplo):
```json
[
  {
    "id": 1,
    "nombre": "Alejandro García",
    "correo": "alejandro.garcia@email.com",
    "nota": 8.5
  },
  ...
]
```

### GET – Obtener un estudiante por ID

```bash
curl http://localhost:3000/api/estudiantes/5
```

**Respuesta (éxito)** – código 200:
```json
{
  "id": 5,
  "nombre": "Eduardo Torres",
  "correo": "e.torres.edu@email.com",
  "nota": 6.4
}
```

**Respuesta (no encontrado)** – código 404:
```json
{
  "error": "Estudiante no encontrado"
}
```

### POST – Crear un nuevo estudiante

```bash
curl -X POST http://localhost:3000/api/estudiantes \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Ana Fernández","correo":"ana@email.com","nota":9.0}'
```

**Respuesta (éxito)** – código 201:
```json
{
  "id": 21,
  "nombre": "Ana Fernández",
  "correo": "ana@email.com",
  "nota": 9
}
```

**Respuesta (error - campos faltantes)** – código 400:
```json
{
  "error": "Faltan campos: nombre, correo, nota"
}
```

### PUT – Actualizar un estudiante existente

```bash
curl -X PUT http://localhost:3000/api/estudiantes/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Alejandro García Actualizado","correo":"nuevo@email.com","nota":9.9}'
```

**Respuesta (éxito)** – código 200:
```json
{
  "id": 1,
  "nombre": "Alejandro García Actualizado",
  "correo": "nuevo@email.com",
  "nota": 9.9
}
```

### DELETE – Eliminar un estudiante

```bash
curl -X DELETE http://localhost:3000/api/estudiantes/21
```

**Respuesta** – código 204 (sin contenido). Si el ID no existe, responde con 404.

## 🧪 Probar con Postman / Insomnia

Puedes importar las mismas peticiones usando las rutas y el método HTTP correspondiente. No olvides enviar el cuerpo en formato JSON para `POST` y `PUT`.

## ⚠️ Nota importante

Los datos se guardan **únicamente en memoria**. Si detienes el servidor, perderás cualquier cambio (altas, modificaciones o bajas). Para persistencia real, necesitarías conectar una base de datos (MongoDB, PostgreSQL, etc.).

## 📄 Licencia

Este proyecto es de uso libre con fines educativos.
```
