import axios from "axios";
// api instance with baseURL and headers set
export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: { "Content-Type": "application/json" },
});

export async function apiGet<T>(path: string): Promise<T> {
    const res = await api.get<T>(path);
    return res.data;
}

export async function apiPost<T>(path: string, body: unknown): Promise<T> {
    const res = await api.post<T>(path, body);
    return res.data;
}
