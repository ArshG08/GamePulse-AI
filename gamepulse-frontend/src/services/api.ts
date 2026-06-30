import axios from "axios";

// Falls back to the existing local FastAPI URL so local dev behavior is unchanged;
// set NEXT_PUBLIC_API_BASE_URL when deploying (e.g. to Railway/Vercel).
const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://127.0.0.1:8000";

const api = axios.create({
  baseURL,
});

export default api;