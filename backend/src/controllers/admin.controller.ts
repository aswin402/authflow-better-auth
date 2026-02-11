import type { Context } from "hono";
import { auth } from "../auth/better-auth";

export const getAdminPage = async (c: Context) => {
  const session = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  if (!session?.user) {
    return c.json({ message: "Unauthorized" }, 401);
  }

  return c.json({
    message: "Welcome to admin page",
    name: session.user.name,
    email: session.user.email,
  });
};
