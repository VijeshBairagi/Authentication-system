import express from "express";
const app = express();
import authRoutes from "./routes/auth.route.js";

app.use(express.json());

app.use("/api/auth", authRoutes);


app.get("/", (req, res) => {
  res.send("Welcome to the Authentication System API");
});

export default app;
