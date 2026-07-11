import express from "express";
import cors from "cors";
import "dotenv/config";
import feedbackRoutes from "./routes/feedback";
import { errorHandler } from "./middleware/errorHandler";
import morgan from "morgan";
const app = express();
app.use(cors());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json());
app.use("/api", feedbackRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
    });
});

app.use(errorHandler);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Api running on PORT ${PORT}`);
});
