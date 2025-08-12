// src/api.js
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(errText || `HTTP error ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

export const getItems = () => request("/items", { method: "GET" });
export const createItem = (data) =>
  request("/items", { method: "POST", body: JSON.stringify(data) });
export const updateItem = (id, data) =>
  request(`/items/${id}`, { method: "PATCH", body: JSON.stringify(data) });
export const deleteItem = (id) =>
  request(`/items/${id}`, { method: "DELETE" });
