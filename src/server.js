import app from "./app.js";
import { connectDB } from "./config/database.js";
import User from "./models/User.js";
import dotenv from "dotenv";

dotenv.config();

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await connectDB();

    await User.sync();
    console.log("📦 Tabla users sincronizada.");

    app.listen(PORT, () => {
      console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
    });

  } catch (error) {
    console.error("❌ Error al iniciar el servidor:", error.message);
  }
};

startServer();