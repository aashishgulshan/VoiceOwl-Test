import { Router } from "express";
import { azureController } from "../controllers/azure.controller";

const router = Router();

router.post("/", azureController.create);
router.get("/", azureController.create);


export default router;
