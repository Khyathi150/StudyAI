
import { apiClient } from "./api.js";
export const getTasks = () => {
  return apiClient("/tasks", {
    method: "GET",
  });
};
export const createTask = (data) => {
  return apiClient("/tasks", {
    method: "POST",
    body: JSON.stringify(data),
  });
};
export const updateTask = (id, data) => {
  return apiClient(`/tasks/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
};
export const deleteTask = (id) => {
  return apiClient(`/tasks/${id}`, {
    method: "DELETE",
  });
};
