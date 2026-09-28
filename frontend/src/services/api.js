
import { API_ORIGIN, csrfToken, ensureCsrfCookie } from "./session";
const BASE_URL = `${API_ORIGIN}/api`;

export const apiRequest = async (
  url,
  method = "GET",
  data = null,
  retryCsrf = true
) => {

  try {

    if (!["GET", "HEAD", "OPTIONS"].includes(method.toUpperCase())) {
      await ensureCsrfCookie();
    }

    const cleanUrl = url.startsWith('/')
      ? url
      : `/${url}`;

    // =========================
    // HEADERS
    // =========================

    const headers = {

      "Accept": "application/json",

      ...(csrfToken() ? { "X-XSRF-TOKEN": csrfToken() } : {}),
    };

    let body = data;

    // =========================
    // JSON DATA
    // =========================

    if (
      data &&
      !(data instanceof FormData)
    ) {

      headers["Content-Type"] =
        "application/json";

      body = JSON.stringify(data);
    }

    // =========================
    // FETCH API
    // =========================

    const res = await fetch(
      `${BASE_URL}${cleanUrl}`,
      {
        method,
        credentials: "include",
        headers,
        body,
      }
    );

    if (res.status === 419 && retryCsrf) {
      await ensureCsrfCookie(true);
      return apiRequest(url, method, data, false);
    }

    // =========================
    // RESPONSE
    // =========================

    const responseText =
      await res.text();

    let responseData;

    try {

      responseData =
        responseText
          ? JSON.parse(responseText)
          : null;

    } catch (e) {

      responseData =
        responseText;
    }

    // =========================
    // ERROR
    // =========================

    if (!res.ok) {

      const error = new Error(

        responseData?.message

        || `Lỗi ${res.status}`
      );
      error.status = res.status;
      throw error;
    }

    return responseData;

  } catch (err) {

    console.error(

      "❌ API Error:",

      err.message
    );

    throw err;
  }
};

// =========================
// GET ALL
// =========================

export const getAll = (
  endpoint
) =>

  apiRequest(
    endpoint,
    "GET"
  );

// =========================
// GET ONE
// =========================

export const getOne = (
  endpoint,
  id
) =>

  apiRequest(
    `${endpoint}/${id}`,
    "GET"
  );

// =========================
// CREATE
// =========================

export const create = (
  endpoint,
  data
) =>

  apiRequest(
    endpoint,
    "POST",
    data
  );

// =========================
// UPDATE
// =========================

export const update = (
  endpoint,
  id,
  data
) => {

  const finalId =

    (id && typeof id === 'object')

      ? id.id

      : id;

  if (!finalId) return;

  return apiRequest(

    `${endpoint}/${finalId}`,

    "PUT",

    data
  );
};

// =========================
// DELETE
// =========================

export const remove = (
  endpoint,
  id
) =>

  apiRequest(

    `${endpoint}/${id}`,

    "DELETE"
  );

// =========================
// UPDATE DIRECT
// =========================

export const updateDirect = (
  endpoint,
  data = {}
) => {

  return apiRequest(

    endpoint,

    "PUT",

    data
  );
};

// =========================
// UPDATE DATA
// =========================

export const updateData = (
  endpoint,
  data = {}
) => {

  return apiRequest(

    endpoint,

    "PUT",

    data
  );
};

// =========================
// DELETE DATA
// =========================

export const deleteData = (
  endpoint
) => {

  return apiRequest(

    endpoint,

    "DELETE"
  );
};
