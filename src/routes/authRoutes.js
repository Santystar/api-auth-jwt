import { Router } from "express";
import { register, login, getProfile } from "../controllers/authController.js";
import { verifyToken, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = Router();

// ======================
// RUTAS PÚBLICAS
// ======================
router.post("/register", register);
router.post("/login", login);

// ======================
// RUTA PROTEGIDA - PERFIL
// ======================
router.get("/profile", verifyToken, getProfile);

// ======================
// RUTA SOLO ADMIN
// ======================
router.get(
  "/admin",
  verifyToken,
  authorizeRoles("ADMIN"),
  (req, res) => {
    res.json({
      ok: true,
      message: "Ruta solo para administradores"
    });
  }
);

export default router;