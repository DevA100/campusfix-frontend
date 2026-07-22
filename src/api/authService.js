/**
 * Authentication API calls.
 * Error messages are already normalized to clean strings by the
 * axiosClient response interceptor, so no local error handling
 * is needed here — just let errors propagate.
 */

import axiosClient from "./axiosClient";

export async function login(email, password) {
  const form = new URLSearchParams();
  form.append("grant_type", "password");
  form.append("username", email);
  form.append("password", password);

  const response = await axiosClient.post("/auth/login", form, {
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Accept: "application/json",
    },
  });
  return response.data;
}

export async function register(payload) {
  const data = {
    ...payload,
    role_name: payload.role_name.toUpperCase(),
  };
  const response = await axiosClient.post("/auth/register", data);
  return response.data;
}

export async function fetchCurrentUser() {
  const response = await axiosClient.get("/users/me");
  return response.data;
}
