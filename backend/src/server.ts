import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import auctionRoutes from "./routes/auctionRoutes"
import categoryRoutes from "./routes/categoryRoutes"
import authRoutes from "./routes/authRoutes";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/auction",auctionRoutes);
app.use("/api/category",categoryRoutes);
app.get("/", (req, res) => {
  res.json({ message: "Auction API running" });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});