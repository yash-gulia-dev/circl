import { mockResolve } from "../lib/mockAdapter";
import { upcomingEvents } from "../lib/fixtures";
// import { apiClient } from "../lib/apiClient";

export const eventsService = {
  // GET /events/upcoming?days=7
  getUpcomingEvents: (_days = 7) => mockResolve(upcomingEvents),
  // => apiClient.get(`/events/upcoming?days=${_days}`)
};
