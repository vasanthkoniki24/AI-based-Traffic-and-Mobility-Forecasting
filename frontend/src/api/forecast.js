import client from "./client";

export const trainModel = (routeId) =>
  client.post(`/forecast/train/${routeId}`);

export const generateForecast = (routeId,hours=24) =>
  client.post(`/forecast/prophet/${routeId}`,{
    hours
  });