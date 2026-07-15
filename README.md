# OldTime Backend

## Descripción General

OldTime es un proyecto Full Stack orientado a la compra y venta de relojes vintage y de colección.

En la primera entrega se desarrolló el frontend utilizando HTML, CSS, Bootstrap y JavaScript.

Esta segunda entrega corresponde al desarrollo del backend, donde se implementa la estructura inicial del servidor utilizando Node.js, Express.js, MongoDB y Mongoose, sentando las bases para la futura integración con el frontend.

---

## Funcionalidades

- Configuración del servidor con Express.js.
- Organización del proyecto mediante arquitectura por carpetas.
- Configuración de variables de entorno con Dotenv.
- Preparación de la conexión con MongoDB Atlas mediante Mongoose.
- Modelo de Usuario.
- Modelo de Producto.
- Endpoint de prueba para verificar el funcionamiento del servidor.
- Base preparada para futuras rutas, controladores e integración con el frontend.

---

## Tecnologías utilizadas

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- Dotenv
- pnpm

---

## Autores

**Emmanuel Rodríguez Delgado**

**Rol:** Estudiante de Desarrollo Full Stack.

---

## Requisitos

- Node.js
- pnpm

---

## Instalación

### Clonar el repositorio

```bash
git clone URL_DEL_REPOSITORIO
```

### Entrar a la carpeta

```bash
cd oldtime-backend
```

### Instalar dependencias

```bash
pnpm install
```

### Configurar variables de entorno

```env
PORT=3000
URI_MONGO=tu_cadena_de_conexion
```

### Ejecutar

```bash
pnpm dev
```

o

```bash
pnpm start
```

---

## Estado del proyecto

🚧 **Proyecto en desarrollo.**

Actualmente se encuentra implementada la estructura base del backend utilizando Express.js, la organización por carpetas, los modelos de Usuario y Producto, el manejo de variables de entorno y la configuración para la conexión con MongoDB Atlas.

**Nota:** Durante el desarrollo del proyecto se presentó un inconveniente con la conexión a MongoDB Atlas (`querySrv ECONNREFUSED`), situación que también fue reportada por otros estudiantes del bootcamp. Se encontró una solución alternativa propuesta durante la clase, pero se decidió mantener la implementación original mientras el instructor revisa el comportamiento de la conexión.

---

## Contacto

**GitHub:**

https://github.com/EmmanuelDelgado7

Proyecto académico desarrollado como parte del Bootcamp de Desarrollo Full Stack.
