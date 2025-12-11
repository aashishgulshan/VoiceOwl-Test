import axiosClient from "./axiosClient";

export const azureAPI = {
  create: (audioUrl: string) =>
    axiosClient.post("/api/azure-transcription", { audioUrl }),
};
