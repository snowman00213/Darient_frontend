import axios from "axios";
import { API_BASE_URL, API_KEY, assertEnv } from "./config";

assertEnv();

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  // Many backends use x-api-key; if yours uses Authorization, change here.
  config.headers = config.headers ?? {};
  config.headers["x-api-key"] = API_KEY;
  config.headers["Content-Type"] = "application/json";
  return config;
});

export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const msg =
      (err.response?.data as any)?.message ||
      (err.response?.data as any)?.error ||
      err.response?.statusText ||
      err.message;
    return msg || "Request failed";
  }
  if (err instanceof Error) return err.message;
  return "Something went wrong";
}
