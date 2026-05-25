import client from "./client";

export const runSimulation = (payload) =>
  client.post("/simulation/",payload);