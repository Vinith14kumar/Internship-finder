(function () {
  const apiBaseUrl = String(window.APP_CONFIG.apiBaseUrl).replace(/\/+$/, "");

  async function request(path, options) {
    let response;
    try {
      response = await fetch(`${apiBaseUrl}${path}`, options);
    } catch {
      throw new Error(`Cannot reach the backend API at ${apiBaseUrl}. Make sure the backend server is running.`);
    }

    let payload;
    try {
      payload = await response.json();
    } catch {
      throw new Error("The backend returned an invalid response. Check that the API URL is correct.");
    }

    if (!response.ok || payload.status !== "success") {
      const message = Array.isArray(payload.errors)
        ? payload.errors.map((error) => error.message).filter(Boolean).join(" ")
        : "";
      throw new Error(message || `Backend request failed with status ${response.status}.`);
    }

    return payload.data;
  }

  window.InternshipApi = Object.freeze({
    listInternships() {
      return request("/api/internships?limit=50");
    },
    submitApplication(id, application) {
      return request(`/api/internships/${encodeURIComponent(id)}/applications`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(application),
      });
    },
  });
})();
