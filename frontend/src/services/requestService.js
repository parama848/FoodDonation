import api from "./api";

export const requestService = {
  create: (payload) => api.post("/requests", payload).then((r) => r.data),
  myRequests: () => api.get("/requests/my-requests").then((r) => r.data),
  forDonation: (id) => api.get(`/requests/donation/${id}`).then((r) => r.data),
  accept: (id) => api.patch(`/requests/${id}/accept`).then((r) => r.data),
  reject: (id) => api.patch(`/requests/${id}/reject`).then((r) => r.data),
};
