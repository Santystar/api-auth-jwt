import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";

const app = express();

// Middlewares globales
app.use(cors());
app.use(express.json()); // Permite recibir JSON en las peticiones
app.use("/api/auth", authRoutes);
// Ruta de prueba
app.get("/", (req, res) => {
  res.json({
    ok: true,
    message: "API Auth SENA funcionando correctamente 🚀"
  });
});

export default app;