import axios from "axios";

let memoryId = null;

function getVisitorId() {
  try {
    let id = localStorage.getItem("visitorId");
    if (!id) {
      id = crypto.randomUUID();
      localStorage.setItem("visitorId", id);
    }
    return id;
  } catch {
    // storage blocked: keep an id for this tab only
    if (!memoryId) memoryId = crypto.randomUUID();
    return memoryId;
  }
}

const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use((config) => {
  config.headers["x-visitor-id"] = getVisitorId();
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) =>
    Promise.reject(
      new Error(err.response?.data?.message || "Could not reach the server.")
    )
);

export const getTasks = async () => (await api.get("/tasks")).data;
export const createTask = async (data) => (await api.post("/tasks", data)).data;
export const updateTask = async (id, data) => (await api.put(`/tasks/${id}`, data)).data;
export const deleteTask = async (id) => (await api.delete(`/tasks/${id}`)).data;
export const reanalyzeTask = async (id) => (await api.post(`/tasks/${id}/reanalyze`)).data;

export const getAnalytics = async () => (await api.get("/analytics")).data;