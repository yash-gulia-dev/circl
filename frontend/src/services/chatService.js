import { mockResolve } from "../lib/mockAdapter";
import { messagesByCircle } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const chatService = {
  // GET /circles/:circleId/messages
  getMessages: (circleId) => mockResolve(messagesByCircle[circleId] ?? []),
  // => apiClient.get(`/circles/${circleId}/messages`)

  // POST /circles/:circleId/messages
  sendMessage: (circleId, payload) =>
    mockResolve({ id: `msg_${Date.now()}`, circleId, createdAt: new Date().toISOString(), ...payload }),
  // => apiClient.post(`/circles/${circleId}/messages`, payload)
};
