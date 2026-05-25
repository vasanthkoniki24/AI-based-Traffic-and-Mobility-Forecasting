import client from "./client";

export const getAnomalies = () =>
  client.get("/anomalies/");