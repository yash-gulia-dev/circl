import { mockResolve } from "../lib/mockAdapter";
import { currentUser } from "../lib/fixtures";
import { apiClient } from "../lib/apiClient";

export const authService = {

  login: async (payload) => {

    const response = await apiClient.post(
      "/auth/login",
      payload
    );

    return response;
  },

  signup: async (payload) => {

    const response = await apiClient.post(
      "/auth/signup",
      payload
    );

    return response;
  },

  me: async () => {
    return await apiClient.get("/auth/me");
  }

};
