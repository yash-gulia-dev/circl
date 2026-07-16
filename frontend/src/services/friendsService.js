// import { mockResolve } from "../lib/mockAdapter";
// import { friends, incomingFriendRequests, discoverableUsers } from "../lib/fixtures";
import { apiClient } from "../lib/apiClient";

export const friendsService = {
  // GET /friends
  getFriends: () => apiClient.get("/friends"),

  // GET /friends/requests
  getIncomingRequests: () => apiClient.get("/friends/requests"),

  // GET /friends/search?q=
  searchUsers: (query) =>
    apiClient.get(`/friends/search?q=${encodeURIComponent(query)}`),

  // POST /friends/requests
  sendFriendRequest: (targetUserId) => apiClient.post("/friends/requests", { userId: targetUserId }),

  // PATCH /friends/requests/:id/accept
  acceptFriendRequest: (requestId) =>
    apiClient.patch(`/friends/requests/${requestId}/accept`),

  // PATCH /friends/requests/:id/decline
  declineFriendRequest: (requestId) =>
    apiClient.patch(`/friends/requests/${requestId}/decline`),

  // DELETE /friends/:id
  removeFriend: (friendId) => apiClient.delete(`/friends/${friendId}`),
};
