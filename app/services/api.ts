// API Service Layer - Ready for backend integration
// Replace BASE_URL with your actual API endpoint

const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "/api";

async function request<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: "An error occurred" }));
    throw new Error(error.message || `HTTP ${response.status}`);
  }
  return response.json();
}

export const api = {
  get: <T>(endpoint: string) => request<T>(endpoint),
  post: <T>(endpoint: string, data: unknown) =>
    request<T>(endpoint, { method: "POST", body: JSON.stringify(data) }),
  put: <T>(endpoint: string, data: unknown) =>
    request<T>(endpoint, { method: "PUT", body: JSON.stringify(data) }),
  delete: <T>(endpoint: string) => request<T>(endpoint, { method: "DELETE" }),
  patch: <T>(endpoint: string, data: unknown) =>
    request<T>(endpoint, { method: "PATCH", body: JSON.stringify(data) }),
};

// Blog API
export const blogApi = {
  getAll: () => api.get("/blogs"),
  getById: (id: number) => api.get(`/blogs/${id}`),
  create: (data: unknown) => api.post("/blogs", data),
  update: (id: number, data: unknown) => api.put(`/blogs/${id}`, data),
  delete: (id: number) => api.delete(`/blogs/${id}`),
  schedule: (id: number, date: string, time: string) =>
    api.patch(`/blogs/${id}/schedule`, { publishDate: date, publishTime: time }),
};

// Company API
export const companyApi = {
  getAll: () => api.get("/companies"),
  getById: (id: number) => api.get(`/companies/${id}`),
  create: (data: unknown) => api.post("/companies", data),
  update: (id: number, data: unknown) => api.put(`/companies/${id}`, data),
  delete: (id: number) => api.delete(`/companies/${id}`),
};

// Category API
export const categoryApi = {
  getAll: () => api.get("/categories"),
  create: (data: unknown) => api.post("/categories", data),
  update: (id: number, data: unknown) => api.put(`/categories/${id}`, data),
  delete: (id: number) => api.delete(`/categories/${id}`),
};

// Notification API
export const notificationApi = {
  getAll: () => api.get("/notifications"),
  markRead: (id: string) => api.patch(`/notifications/${id}/read`, {}),
  markAllRead: () => api.patch("/notifications/read-all", {}),
};
