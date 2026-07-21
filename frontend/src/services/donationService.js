import api from "./api";

export const donationService = {
  // Get all public donations
  listPublic: (params) => api.get("/donations", { params }).then((r) => r.data),

  // Get single donation
  getById: (id) => api.get(`/donations/${id}`).then((r) => r.data),

  // Get logged-in donor donations
  myDonations: () => api.get("/donations/my/donations").then((r) => r.data),

  // Get nearby donations (foundation)
  nearby: (params) => api.get("/donations/nearby", { params }).then((r) => r.data),

  // Create donation
  create: (formData) =>
    api
      .post("/donations", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((r) => r.data),

  // Update donation
  update: (id, formData) =>
    api
      .put(`/donations/${id}`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((r) => r.data),

  // Update donation status
  setStatus: (id, status) =>
    api
      .patch(`/donations/${id}/status`, {
        status,
      })
      .then((r) => r.data),

  // Delete donation
  remove: (id) => api.delete(`/donations/${id}`).then((r) => r.data),
};
