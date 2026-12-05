import axios from "axios";

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

export const getTasks = async () => (await api.get("/tasks")).data;
export const createTask = async (data) => (await api.post("/tasks", data)).data;
export const updateTask = async (id, data) => (await api.put(`/tasks/${id}`, data)).data;
export const deleteTask = async (id) => (await api.delete(`/tasks/${id}`)).data;
export const reanalyzeTask = async (id) => (await api.post(`/tasks/${id}/reanalyze`)).data;