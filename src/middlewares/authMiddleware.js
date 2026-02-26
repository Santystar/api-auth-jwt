// ==========================================
// MIDDLEWARE DE AUTENTICACIÓN Y AUTORIZACIÓN
// ==========================================

import jwt from "jsonwebtoken";

/**
 * Middleware para verificar el token JWT
 */
const verifyToken = (req, res, next) => {
  try {
    // 1️⃣ Obtener el header Authorization
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        ok: false,
        message: "Acceso denegado. No se proporcionó token."
      });
    }

    // 2️⃣ Verificar formato: Bearer TOKEN
    const parts = authHeader.split(" ");

    if (parts.length !== 2 || parts[0] !== "Bearer") {
      return res.status(401).json({
        ok: false,
        message: "Formato de token inválido."
      });
    }

    const token = parts[1];

    // 3️⃣ Verificar token con la clave secreta
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4️⃣ Guardar usuario decodificado en la request
    req.user = decoded;

    // 5️⃣ Continuar
    next();

  } catch (error) {
    return res.status(401).json({
      ok: false,
      message: "Token inválido o expirado."
    });
  }
};

/**
 * Middleware para autorizar por roles
 */
const authorizeRoles = (...rolesPermitidos) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        ok: false,
        message: "Usuario no autenticado."
      });
    }

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({
        ok: false,
        message: "No tienes permisos para acceder a esta ruta."
      });
    }

    next();
  };
};

export { verifyToken, authorizeRoles };