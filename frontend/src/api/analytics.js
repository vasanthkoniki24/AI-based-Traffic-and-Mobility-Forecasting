import client from "./client";

export const getSummary = () =>
  client.get("/analytics/summary");

export const getRouteComparison = () =>
  client.get("/analytics/route-comparison");

export const getPeakHours = () =>
  client.get("/analytics/peak-hours");