import { mockResolve } from "../lib/mockAdapter";
import { friends, incomingFriendRequests, discoverableUsers } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const friendsService = {
  // GET /friends
  getFriends: () => mockResolve(friends),
  // => apiClient.get("/friends")

  // GET /friends/requests
  getIncomingRequests: () => mockResolve(incomingFriendRequests),
  // => apiClient.get("/friends/requests")

  // GET /friends/search?q=
  searchUsers: (query) =>
    mockResolve(
      discoverableUsers.filter((u) =>
        u.name.toLowerCase().includes(query.toLowerCase())
      )
    ),
  // => apiClient.get(`/friends/search?q=${encodeURIComponent(query)}`)

  // POST /friends/requests
  sendFriendRequest: (userId) => mockResolve({ status: "pending", userId }),
  // => apiClient.post("/friends/requests", { userId })

  // PATCH /friends/requests/:id/accept
  acceptFriendRequest: (requestId) =>
    mockResolve({ id: requestId, status: "accepted" }),
  // => apiClient.patch(`/friends/requests/${requestId}/accept`)

  // PATCH /friends/requests/:id/decline
  declineFriendRequest: (requestId) =>
    mockResolve({ id: requestId, status: "declined" }),
  // => apiClient.patch(`/friends/requests/${requestId}/decline`)

  // DELETE /friends/:id
  removeFriend: (friendId) => mockResolve({ id: friendId, removed: true }),
  // => apiClient.delete(`/friends/${friendId}`)
};
