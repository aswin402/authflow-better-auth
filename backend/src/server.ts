import "dotenv/config";
import { Hono } from "hono";
import { logger as httpLogger } from "hono/logger";
import { cors } from "hono/cors";

import { logger } from "./utils/logger";
import { globalErrorHandler } from "./middleware/error";
import adminRoutes from "./routes/admin.routes";
import { auth } from "./auth/better-auth";

const app = new Hono();

const PORT = process.env.PORT || 5000;

/**
 * Middlewares
 */
app.use("*", httpLogger());
app.use(
  "*",
  cors({
    origin: ["http://localhost:3000", "http://localhost:3001"],
    credentials: true,
  })
);

/**
 * Routes
 */
app.get("/", (c) => {
  logger.info("Root route hit");
  return c.text(`running on ${PORT}`);
});

app.get("/health", (c) => {
  return c.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// Mount Better-Auth endpoints
app.on(["POST", "GET"], "/api/auth/*", (c) => {
  return auth.handler(c.req.raw);
});

app.route("/admin", adminRoutes);

 // 404 handler
app.notFound((c) =>
  c.json({ message: "Route not found" }, 404)
);

// Global error handler (MUST be last)
app.onError(globalErrorHandler);


 // Server start log
logger.info(`Server initialized on port ${PORT}`);

export default {
  port: PORT,
  fetch: app.fetch,
};
