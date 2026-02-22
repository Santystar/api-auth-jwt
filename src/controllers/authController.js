import User from "../models/User.js";
import bcrypt from "bcryptjs";

// ======================
// REGISTRO DE USUARIO
// ======================
export const register = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    // Validar campos básicos
    if (!nombre || !email || !password) {
      return res.status(400).json({
        ok: false,
        message: "Todos los campos son obligatorios",
      });
    }

    // Verificar si el usuario ya existe
    const existingUser = await User.findOne({ where: { email } });

    if (existingUser) {
      return res.status(400).json({
        ok: false,
        message: "El usuario ya está registrado",
      });
    }

    // Hashear contraseña
    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    // Crear usuario
    const newUser = await User.create({
      nombre,
      email,
      passwordHash,
    });

    return res.status(201).json({
      ok: true,
      message: "Usuario registrado correctamente",
      user: {
        id: newUser.id,
        nombre: newUser.nombre,
        email: newUser.email,
        rol: newUser.rol,
      },
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error interno del servidor",
      error: error.message,
    });
  }

};

// ======================
// LOGIN DE USUARIO
// ======================

import jwt from "jsonwebtoken";

export const login = async (req, res) => {
  try {
    // 1️⃣ Extraer datos enviados desde el cliente
    const { email, password } = req.body;

    // 2️⃣ Validar que los campos no estén vacíos
    if (!email || !password) {
      return res.status(400).json({
        ok: false,
        message: "Email y contraseña son obligatorios"
      });
    }

    // 3️⃣ Verificar si el usuario existe en la base de datos
    const user = await User.findOne({ where: { email } });

    if (!user) {
      return res.status(404).json({
        ok: false,
        message: "Usuario no encontrado"
      });
    }

    // 4️⃣ Comparar la contraseña ingresada con la almacenada (hasheada)
    const passwordValido = await bcrypt.compare(password, user.passwordHash);

    if (!passwordValido) {
      return res.status(401).json({
        ok: false,
        message: "Contraseña incorrecta"
      });
    }

    // 5️⃣ Generar Token JWT
    // El token incluye información mínima necesaria (payload)
    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        rol: user.rol
      },
      process.env.JWT_SECRET, // clave secreta del .env
      {
        expiresIn: "2h" // el token expira en 2 horas
      }
    );

    // 6️⃣ Responder al cliente con el token
    return res.status(200).json({
      ok: true,
      message: "Login exitoso",
      token
    });

  } catch (error) {
    return res.status(500).json({
      ok: false,
      message: "Error interno del servidor",
      error: error.message
    });
  }
};