import { api } from "./axios";

export const loginApi = (data) =>
  api.post("/auth/login", data).then((res) => res.data.data);

export const registerApi = (data) =>
  api.post("/auth/register", data).then((res) => res.data.data);

export const meApi = () =>
  api.get("/auth/me").then((res) => res.data.data);