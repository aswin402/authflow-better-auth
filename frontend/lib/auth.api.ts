import { api } from "./api";

export const login = async (data: {
  email: string;
  password: string;
}) => {
  const res = await api.post("/auth/sign-in/email", data);
  return res.data;
};

export const register = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const res = await api.post("/auth/sign-up/email", data);
  return res.data;
};

export const logout = async () => {
  const res = await api.post("/auth/sign-out");
  return res.data;
};

export const getSession = async () => {
  try {
    const res = await api.get("/auth/session");
    return res.data;
  } catch (error) {
    console.log("Session fetch error:", error);
    return null;
  }
};
