# API de Autenticación con JWT

## 📌 Descripción del Proyecto

Esta API REST fue desarrollada para implementar un sistema de autenticación y autorización utilizando JSON Web Tokens (JWT).

Permite:

- Registro de usuarios con validaciones
- Inicio de sesión con generación de token
- Acceso a rutas protegidas mediante autenticación
- Control de acceso basado en roles (USER / ADMIN)

Se aplican buenas prácticas como separación por capas, manejo global de errores y encriptación de contraseñas con bcrypt.

---

## 🛠 Tecnologías Usadas

- Node.js
- Express.js
- MySQL
- Sequelize ORM
- JSON Web Token (jsonwebtoken)
- bcryptjs
- dotenv
- cors

---

## 🔐 Variables de Entorno Necesarias

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:


PORT=3000

DB_NAME=nombre_base_datos
DB_USER=usuario
DB_PASSWORD=contraseña
DB_HOST=localhost

JWT_SECRET=clave_super_secreta_para_firmar_tokens


⚠️ El archivo `.env` no debe subirse al repositorio (debe incluirse en `.gitignore`).

---

## 🚀 Cómo Ejecutar el Proyecto

1. Clonar el repositorio:


git clone <url-del-repositorio>


2. Instalar dependencias:


npm install


3. Configurar las variables de entorno en el archivo `.env`.

4. Ejecutar el servidor:


node src/server.js


El servidor iniciará en:


http://localhost:3000


---

## 📌 Endpoints Documentados

### 🔹 Registro de Usuario


POST /api/auth/register


Body (JSON):

```json
{
  "nombre": "Santy",
  "email": "santy@test.com",
  "password": "123456"
}
🔹 Login
POST /api/auth/login

Body (JSON):

{
  "email": "santy@test.com",
  "password": "123456"
}

Respuesta exitosa:

{
  "ok": true,
  "message": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
🔹 Perfil (Ruta Protegida)
GET /api/auth/profile

Header requerido:

Authorization: Bearer TU_TOKEN_AQUI
🔹 Ruta Solo Administradores
GET /api/auth/admin

Requiere:

Token válido

Rol ADMIN

Header requerido:

Authorization: Bearer TU_TOKEN_AQUI
🔑 Ejemplo de Uso del Token

Realizar login.

Copiar el token generado.

Enviar el token en las rutas protegidas usando el header:

Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

Si el token es válido y no ha expirado:

Se permitirá el acceso a /profile

Se permitirá acceso a /admin solo si el rol es ADMIN

Si el token es inválido o expiró:

Responderá con código 401

📂 Estructura del Proyecto
src/
 ├── config/
 ├── controllers/
 ├── middlewares/
 ├── models/
 ├── routes/
 ├── app.js
 └── server.js
🛡 Seguridad Implementada

Contraseñas encriptadas con bcrypt

Tokens firmados con JWT_SECRET

Middleware de verificación de token

Middleware de autorización por roles

Manejo global de errores

Respuestas HTTP adecuadas (400, 401, 403, 404, 500)