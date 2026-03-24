// src/app.ts
import express from "express";
import cors from "cors";
import taskRoutes from "./routes/task.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/tasks", taskRoutes);

//add heatlth check
app.get("/health", (req, res) => {
    res.json({ status: "200" , message: "OK"});
});

//server running info
app.listen(5000, () => console.log("Server running on port 5000"));

export default app;
