import api from "./api";

export const adminService = {
  dashboardStats: async () => {
    const response = await api.get("/admin/dashboard");
    return response.data;
  },

  getUsers: async () => {
    const response = await api.get("/admin/users");
    return response.data;
  },

  verifyFoundation: async (id) => {
    const response = await api.patch(`/admin/verify/${id}`);
    return response.data;
  },

  deleteUser: async (id) => {
    const response = await api.delete(`/admin/user/${id}`);
    return response.data;
  },
};
