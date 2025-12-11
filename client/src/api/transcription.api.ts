import axiosClient from "./axiosClient";

export const transcriptionAPI = {
  create: (audioUrl: string) =>
    axiosClient.post("/api/transcriptions", { audioUrl }),

  getAll: () =>
    axiosClient.get("/api/transcriptions"),
};
