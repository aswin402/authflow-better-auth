import { Hono } from "hono";
import * as AuthController from "../controllers/auth.controller";

const router = new Hono();

router.post("/register", (c) => AuthController.register(c));
router.post("/login", (c) => AuthController.login(c));
router.post("/logout", (c) => AuthController.logout(c));
router.get("/me", (c) => AuthController.me(c));

export default router;
