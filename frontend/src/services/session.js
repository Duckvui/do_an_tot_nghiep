// Web and API must use the same hostname for the local cookie flow.
export const API_ORIGIN = (process.env.REACT_APP_API_ORIGIN ||
  `${window.location.protocol}//${window.location.hostname}:8000`).replace(/\/$/, "");

export function csrfToken() {
  const cookie = document.cookie.split("; ").find((item) => item.startsWith("XSRF-TOKEN="));
  return cookie ? decodeURIComponent(cookie.slice("XSRF-TOKEN=".length)) : null;
}

let csrfRequest;
export async function ensureCsrfCookie(force = false) {
  if (!force && csrfToken()) return;
  if (!csrfRequest) {
    csrfRequest = fetch(`${API_ORIGIN}/sanctum/csrf-cookie`, {
      credentials: "include",
      headers: { Accept: "application/json" },
    }).then((response) => {
      if (!response.ok || !csrfToken()) {
        throw new Error("Không thể khởi tạo phiên đăng nhập. Hãy kiểm tra hostname của web và API.");
      }
    }).finally(() => { csrfRequest = null; });
  }
  return csrfRequest;
}

localStorage.removeItem("token");
