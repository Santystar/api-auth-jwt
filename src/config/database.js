import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

// Creamos una instancia de Sequelize con los datos del .env
const sequelize = new Sequelize(
  process.env.DB_NAME,      // Nombre de la base de datos
  process.env.DB_USER,      // Usuario
  process.env.DB_PASSWORD,  // Contraseña
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false, // Evita que muestre SQL en consola
  }
);

// Función para probar la conexión
export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexión a MySQL establecida correctamente.");
  } catch (error) {
    console.error("❌ Error al conectar a la base de datos:", error.message);
    process.exit(1);
  }
};

export default sequelize;