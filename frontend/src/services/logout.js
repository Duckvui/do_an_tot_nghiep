import { apiRequest } from "./api";

export async function logout() {
  try {
    await apiRequest("/browser/logout", "POST");
  } catch (error) {
    if (error.status !== 401) throw error;
  }
  window.Echo?.disconnect();
  ["token", "user", "permissions", "activePage"].forEach((key) => localStorage.removeItem(key));
}
