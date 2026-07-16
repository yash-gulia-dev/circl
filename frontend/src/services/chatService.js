import { apiClient } from "../lib/apiClient";

export const chatService = {
  // GET /circles/:circleId/messages
  getMessages: (circleId) => apiClient.get(`/circles/${circleId}/messages`),

  // POST /circles/:circleId/messages
  sendMessage: (circleId, payload) =>
    apiClient.post(`/circles/${circleId}/messages`, payload)
};
