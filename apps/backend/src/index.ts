import express from "express";
import cors from "cors";
// import "dotenv/config";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
    });
});

const PORT = 4000;

app.listen(PORT, () => {
    console.log(`Api running on PORT ${PORT}`);
});
