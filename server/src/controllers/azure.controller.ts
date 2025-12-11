import { requestHandler } from "../utils/requestHandler";
import { sendSuccess } from "../utils/responseHandler";
import { azureService } from "../services/azure.service";

export const azureController = {
  create: requestHandler(async (req:any, res:any) => {
    const { audioUrl } = req.body;

    if (!audioUrl) {
      return sendSuccess(res, "audioUrl is required", null, 400);
    }

    const result = await azureService.transcribe(audioUrl) as { _id: string };

    return sendSuccess(res, "Azure transcription created", { id: result._id }, 201);
  })
};
