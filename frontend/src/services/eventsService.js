import { apiClient } from "../lib/apiClient";

export const eventsService = {
  // GET /events/upcoming?days=7
  getUpcomingEvents: (_days = 7) => apiClient.get(`/events/upcoming?days=${_days}`),
};
