import { Router } from "express";
import {
    createFeedback,
    getFeedback,
    getAnalytics,
} from "../controllers/feedback";

const router = Router();

router.post("/feedback", createFeedback);
router.get("/feedback", getFeedback);
router.get("/analytics/summary", getAnalytics);
export default router;
