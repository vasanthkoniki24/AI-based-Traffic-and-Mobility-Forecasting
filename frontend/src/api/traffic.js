import client from "./client";

export const getTraffic = (params={}) =>
  client.get("/traffic/", { params });

export const uploadTraffic = (formData) =>
  client.post("/traffic/upload", formData,{
    headers:{
      "Content-Type":"multipart/form-data"
    }
  });

export const getRoutes = () =>
  client.get("/traffic/routes");

export const getTrafficRecord = (id) =>
  client.get(`/traffic/${id}`);

export const deleteTrafficRecord = (id) =>
  client.delete(`/traffic/${id}`);