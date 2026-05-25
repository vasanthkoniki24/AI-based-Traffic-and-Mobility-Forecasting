import client from "./client";

export const getHeatmapData = () =>
  client.get("/geospatial/heatmap");

export const getRouteMapData = () =>
  client.get("/geospatial/routes");

// Optional aliases if other files are already using these names
export const getHeatmap = getHeatmapData;
export const getRoutesMap = getRouteMapData;