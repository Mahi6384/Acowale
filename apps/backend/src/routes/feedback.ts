import { Router } from "express";
import { createFeedback } from "../controllers/feedback";

const router = Router();

router.post("/feedback", createFeedback);
export default router;
