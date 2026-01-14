export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;
export const API_KEY = import.meta.env.VITE_API_KEY as string;

export function assertEnv() {
  if (!API_BASE_URL) throw new Error("Missing VITE_API_BASE_URL");
  if (!API_KEY) throw new Error("Missing VITE_API_KEY");
}
