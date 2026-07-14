import { mockResolve } from "../lib/mockAdapter";
import { currentUser, circles, friends, importantDates } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

let _importantDates = [...importantDates];

export const profileService = {
  // GET /profile
  getProfile: () =>
    mockResolve({
      ...currentUser,
      stats: {
        circleCount: circles.length,
        friendCount: friends.length,
        memoryCount: 42,
      },
    }),
  // => apiClient.get("/profile")

  // PATCH /profile
  updateProfile: (payload) => mockResolve({ ...currentUser, ...payload }),
  // => apiClient.patch("/profile", payload)

  // GET /profile/important-dates
  getImportantDates: () => mockResolve(_importantDates),
  // => apiClient.get("/profile/important-dates")

  // POST /profile/important-dates
  addImportantDate: (payload) => {
    const created = { id: `d_${Date.now()}`, ...payload };
    _importantDates = [..._importantDates, created];
    return mockResolve(created);
  },
  // => apiClient.post("/profile/important-dates", payload)

  // DELETE /profile/important-dates/:id
  removeImportantDate: (id) => {
    _importantDates = _importantDates.filter((d) => d.id !== id);
    return mockResolve({ id, deleted: true });
  },
  // => apiClient.delete(`/profile/important-dates/${id}`)
};
