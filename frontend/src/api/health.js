import client from "./client";

export const getHealth = async () => {
  const response = await client.get("/health/");
  return response.data;
};

export const getSystemHealth = async () => {
  const response = await client.get("/health/");
  return response.data;
};

export const getLiveHealth = async () => {
  const response = await client.get("/health/live");
  return response.data;
};

export const getReadyHealth = async () => {
  const response = await client.get("/health/ready");
  return response.data;
};