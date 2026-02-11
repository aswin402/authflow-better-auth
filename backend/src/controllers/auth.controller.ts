import type { Context } from "hono";
import { auth } from "../auth/better-auth";


 // Register
export const register = async (c: Context) => {
  const body = await c.req.json();

  const result = await auth.api.signUpEmail({
    body: {
      email: body.email,
      password: body.password,
      name: body.name,
    },
    headers: c.req.raw.headers,
  });

  return c.json(result);
};


//  Login
export const login = async (c: Context) => {
  const body = await c.req.json();

  const result = await auth.api.signInEmail({
    body: {
      email: body.email,
      password: body.password,
    },
    headers: c.req.raw.headers,
  });

  return c.json(result);
};


 // Logout
export const logout = async (c: Context) => {
  const result = await auth.api.signOut({
    headers: c.req.raw.headers,
  });

  return c.json(result);
};


//  Current user
 
export const me = async (c: Context) => {
  const result = await auth.api.getSession({
    headers: c.req.raw.headers,
  });

  return c.json(result);
};
