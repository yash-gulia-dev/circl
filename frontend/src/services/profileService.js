import { apiClient } from "../lib/apiClient";

export const profileService = {                                   

  // GET /profile
  getProfile: () =>
   apiClient.get("/profile"),

  // PATCH /profile
  updateProfile: (payload) => apiClient.patch("/profile", payload),

  // GET /profile/important-dates
  getImportantDates: () => apiClient.get("/profile/important-dates"),

  // POST /profile/important-dates
  addImportantDate: (payload) => {apiClient.post("/profile/important-dates", payload)
  },

  // DELETE /profile/important-dates/:id
  removeImportantDate: (id) => {apiClient.delete(`/profile/important-dates/${id}`)
  },
  
};
