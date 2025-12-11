import mongoose from "mongoose";

const TranscriptionSchema = new mongoose.Schema(
  {
    audioUrl: { type: String, required: true },
    transcription: { type: String, required: true },
    source: { type: String, default: "local" }
  },
  { timestamps: true }
);

// INDEX for fast lookup by date
TranscriptionSchema.index({ createdAt: 1 });

export const Transcription = mongoose.model("Transcription", TranscriptionSchema);
