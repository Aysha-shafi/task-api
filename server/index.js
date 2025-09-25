import dotenv from "dotenv";
import express from "express";
import connectDB from "./config/db.js";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


connectDB(process.env.MONGO_URI || "mongodb://localhost:27017/mern_task_app");


app.use(cors());
app.use(express.json());


import authRoutes from "./routes/auth.js";
import taskRoutes from "./routes/tasks.js";
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);


if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../client/dist"))); 
  app.get("*", (req, res) =>
    res.sendFile(path.join(__dirname, "../client/dist", "index.html"))
  );
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
