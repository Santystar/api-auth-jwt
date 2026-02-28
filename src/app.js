import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// ==========================================
// MIDDLEWARES GLOBALES
// ==========================================
app.use(cors());
app.use(express.json()); // Permite recibir JSON en las peticiones

// ==========================================
// RUTAS
// ==========================================
app.use("/api/auth", authRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "API Auth SENA funcionando correctamente 🚀"
  });
});

// ==========================================
// MANEJO DE RUTA NO ENCONTRADA (404)
// ==========================================
app.use((req, res) => {
  res.status(404).json({
    ok: false,
    message: "Ruta no encontrada"
  });
});

// ==========================================
// MANEJO GLOBAL DE ERRORES (500)
// ==========================================
app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    ok: false,
    message: "Error interno del servidor"
  });
});

export default app;