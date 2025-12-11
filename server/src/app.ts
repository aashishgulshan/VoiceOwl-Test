import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import azureRoutes from "./routes/azure.routes"
import transcriptionRoutes from "./routes/transcription.routes"

import { errorHandler } from "./middleware/error.middleware";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/transcriptions", transcriptionRoutes);
app.use("/api/azure-transcription", azureRoutes);

// Health check
app.get("/", (_req, res) => {
  res.json({ message: "VoiceOwl API running" });
});

// Error Middleware
app.use(errorHandler);

export default app;
