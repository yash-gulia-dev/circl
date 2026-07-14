import { mockResolve } from "../lib/mockAdapter";
import { notifications } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const notificationsService = {
  // GET /notifications
  getNotifications: () => mockResolve(notifications),
  // => apiClient.get("/notifications")

  // PATCH /notifications/:id/read
  markAsRead: (id) => mockResolve({ id, read: true }),
  // => apiClient.patch(`/notifications/${id}/read`)
};
