import client from "./client";

export const getRecommendations = (routeId) =>
  client.get(`/optimization/recommendations/${routeId}`);