/* ================= API CONFIG ================= */

const API_CONFIG = {
  BASE_URL: "https://providersmm.id/api/v2", // ganti
  API_KEY: "0e9cf2ac82fad4273d1ab13c1c534761" // ganti
};

/* ================= API REQUEST ================= */

async function apiRequest(action, data = {}) {
  try {
    const res = await fetch(API_CONFIG.BASE_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        key: API_CONFIG.API_KEY,
        action,
        ...data
      })
    });
    return await res.json();
  } catch (e) {
    return { error: true, message: "API Error" };
  }
}