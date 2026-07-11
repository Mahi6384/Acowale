import { Router } from "express";
import { createFeedback, getFeedback } from "../controllers/feedback";

const router = Router();

router.post("/feedback", createFeedback);
router.get("/feedback", getFeedback);
export default router;
