import { apiClient } from "../lib/apiClient";

export const notificationsService = {
  // GET /notifications
  getNotifications: () => apiClient.get("/notifications"),


  // PATCH /notifications/:id/read
  markAsRead: (id) => apiClient.patch(`/notifications/${id}/read`),
};
