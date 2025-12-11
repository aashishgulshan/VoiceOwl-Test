
import { requestHandler } from "../utils/requestHandler";
import { Request, Response } from "express";
import { sendSuccess, sendError } from "../utils/responseHandler";
import { transcriptionService } from "../services/transcription.service";


export const transcriptionController = {
  create: requestHandler(async (req:Request, res:Response) => {
    const result = await transcriptionService.createTranscription(req.body);
    return sendSuccess(res, "Transcription created", { id: result._id }, 201);
  }),

  list: requestHandler(async (req:Request, res:Response) => {
    const data = await transcriptionService.getLast30Days();
    return sendSuccess(res, "Transcriptions fetched", data);
  })
};
