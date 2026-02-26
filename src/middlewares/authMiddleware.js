// ==========================================
// MIDDLEWARE PARA VERIFICAR TOKEN JWT
// ==========================================

// Importamos la librería jsonwebtoken
// Esta librería nos permite verificar y decodificar tokens
import jwt from "jsonwebtoken";

// Exportamos la función para poder usarla en las rutas
export const verifyToken = (req, res, next) => {

  try {

    // 1️⃣ Obtener el header Authorization
    // El token siempre debe venir en los headers
    const authHeader = req.headers.authorization;

    // 2️⃣ Verificar que exista el header
    if (!authHeader) {
      return res.status(401).json({
        ok: false,
        message: "Acceso denegado. No se proporcionó token."
      });
    }

    // 3️⃣ El formato correcto es:
    // Authorization: Bearer TOKEN
    // Entonces dividimos el texto para extraer solo el token
    const token = authHeader.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        ok: false,
        message: "Formato de token inválido."
      });
    }

    // 4️⃣ Verificar el token usando la clave secreta
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 5️⃣ Guardar la información decodificada del usuario
    // Esto permite que las rutas sepan quién está autenticado
    req.user = decoded;

    // 6️⃣ Si todo está correcto, permitir que continúe a la ruta
    next();

  } catch (error) {

    // Si el token es inválido o está vencido
    return res.status(401).json({
      ok: false,
      message: "Token inválido o expirado."
    });

  }
};