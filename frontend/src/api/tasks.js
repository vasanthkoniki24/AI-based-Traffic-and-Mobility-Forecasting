import client from "./client";

export const getTask = (id) =>
  client.get(`/tasks/${id}`);

export const getActiveTasks = () =>
  client.get("/tasks/active/list");

export const getTaskHistory = () =>
  client.get("/tasks/history/list");