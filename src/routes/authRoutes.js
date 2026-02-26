import { Router } from "express";
import { register, login } from "../controllers/authController.js";
import { verifyToken, authorizeRoles } from "../middlewares/authMiddleware.js";

const router = Router();

// Ruta de registro
router.post("/register", register);
router.post("/login", login);

// Ruta protegida de prueba
router.get("/profile", verifyToken, (req, res) => {
  res.json({
    ok: true,
    message: "Ruta protegida funcionando correctamente",
    user: req.user
  });
});
export default router;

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