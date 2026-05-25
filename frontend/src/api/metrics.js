import client from "./client";

export const getForecastAccuracy = () =>
  client.get("/metrics/forecast-accuracy");