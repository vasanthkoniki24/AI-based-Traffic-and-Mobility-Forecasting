import client from "./client";

export const downloadTrafficReport = () =>
  client.get("/reports/traffic", {
    responseType: "blob",
  });

export const downloadReport = downloadTrafficReport;