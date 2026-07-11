import express from "express";
import cors from "cors";
import "dotenv/config";
import feedbackRoutes from "./routes/feedback";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api", feedbackRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
    });
});

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Api running on PORT ${PORT}`);
});
