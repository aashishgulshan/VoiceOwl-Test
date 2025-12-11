import { Transcription } from "../models/Transcription.model";
import { mockDownload } from "../utils/downloader";
import { TranscriptionRequestDTO } from "../types/transcription.dto";

export class TranscriptionService {
  async createTranscription(payload: TranscriptionRequestDTO) {
    const { audioUrl } = payload;

    await mockDownload(audioUrl);

    const result = await Transcription.create({
      audioUrl,
      transcription: "transcribed text",
      source: "local"
    });

    return result;
  }

  async getLast30Days() {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);

    return Transcription.find({
      createdAt: { $gte: cutoff }
    }).sort({ createdAt: -1 });
  }

}

export const transcriptionService = new TranscriptionService();
