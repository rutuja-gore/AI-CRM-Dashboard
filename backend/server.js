import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import leadsRouter from "./src/routes/leads.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "AI CRM Backend is running!" });
});

app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Backend connected successfully" });
});

// Leads API
app.use("/api/leads", leadsRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});