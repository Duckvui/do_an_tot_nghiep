
const BASE_URL = "http://127.0.0.1:8000/api";

export const apiRequest = async (
  url,
  method = "GET",
  data = null
) => {

  try {

    const token = localStorage.getItem("token");

    const cleanUrl = url.startsWith('/')
      ? url
      : `/${url}`;

    // =========================
    // HEADERS
    // =========================

    const headers = {

      "Accept": "application/json",

      "Authorization": token
        ? `Bearer ${token}`
        : "",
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
        headers,
        body,
      }
    );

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

      throw new Error(

        responseData?.message

        || `Lỗi ${res.status}`
      );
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