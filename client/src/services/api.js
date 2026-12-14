
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export async function apiClient(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    ...(options.body ? { "Content-Type": "application/json" } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    const contentType = response.headers.get("content-type");

    const data = contentType?.includes("application/json") ? await response.json() : await response.text();

    if (!response.ok) {
      throw new Error(
        data?.message || data || `Request failed: ${response.status}`
      );
    }
    return data;
  } catch (error) {
    throw new Error(error.message || "Network error. Please try again.");
  }
}
