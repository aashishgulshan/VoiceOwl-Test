import { Router } from "express";
import { transcriptionController } from "../controllers/transcription.controller";

const router = Router();

router.post("/", transcriptionController.create);
router.get("/", transcriptionController.list);

export default router;
