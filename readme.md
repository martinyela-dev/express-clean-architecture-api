# Express Clean Architecture API

API REST construida con **Node.js + Express**, siguiendo una arquitectura limpia y modular.  
Incluye **middlewares personalizados**, **manejo global de errores**, **validación de datos**,  
y separación clara entre **rutas**, **controladores**, **servicios** y **modelos**.

Este proyecto está diseñado como ejemplo de buenas prácticas para aplicaciones backend en Express.

## 🚀 Características principales

- ✔️ Arquitectura modular y escalable
- ✔️ CRUD completo con separación por capas
- ✔️ Middlewares personalizados:
  - Validación de datos
  - Validación de ObjectId
  - Manejo global de errores
- ✔️ Clase `HttpError` para errores personalizados
- ✔️ Controladores limpios sin lógica de negocio
- ✔️ Servicios responsables de interactuar con la base de datos
- ✔️ Uso de Mongoose y MongoDB
- ✔️ Código preparado para entornos productivos

## 🧪 Endpoints principales

### GET /notes

Obtiene todas las notas.

### GET /notes/:id

Obtiene una nota por ID.

### POST /notes

Crea una nueva nota.  
Incluye validación de datos mediante middleware.

### PUT /notes/:id

Edita una nota existente.

### DELETE /notes/:id

Elimina una nota por ID.

---

## 🛠️ Tecnologías utilizadas

- Node.js
- Express
- MongoDB
- Mongoose

---

## 🧱 Arquitectura

El proyecto sigue una arquitectura por capas:

- **Rutas** → reciben la petición y llaman al controlador
- **Controladores** → gestionan la lógica HTTP
- **Servicios** → contienen la lógica de negocio
- **Modelos** → definen la estructura de datos
- **Middlewares** → validación y manejo de errores

---

## 🧩 Middlewares incluidos

### ✔️ `validateNoteData`

Valida que los datos enviados en el body sean correctos.

### ✔️ `validateObjectId`

Valida que el parámetro `id` sea un ObjectId válido.

### ✔️ `errorHandler`

Middleware global para capturar y gestionar errores de forma centralizada.

---

## 🧨 Errores personalizados

El proyecto incluye una clase `HttpError` para lanzar errores con código de estado personalizado:

```js
throw new HttpError("Recurso no encontrado", 404);
```

## 🔧 Configuración del entorno

Antes de iniciar el proyecto, crea un archivo `.env` en la raíz del repositorio con las siguientes variables:

PORT=3001

MONGO_DB_URI=mongodb://localhost:27017/notesdb

- **PORT** → Puerto donde se ejecutará el servidor Express
- **MONGO_DB_URI** → Cadena de conexión a tu base de datos MongoDB (la anterior es un ejemplo)

Asegúrate de tener MongoDB en ejecución o utiliza un servicio en la nube como MongoDB Atlas.

Ejecuta **npm install** para instalar las dependencias y luego **npm run dev** para arrancar el proyecto en desarrollo o **npm start** para ejecutarlo en modo producción.
