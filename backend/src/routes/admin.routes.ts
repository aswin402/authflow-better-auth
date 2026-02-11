import { Hono } from "hono";
import { getAdminPage } from "../controllers/admin.controller";

const router = new Hono();

router.get("/", getAdminPage);

export default router;
