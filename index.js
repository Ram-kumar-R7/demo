import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import router from "./routers/userRouter.js";

const app = express();
app.use(express.json());

dotenv.config();

// branch new

const PORT = process.env.PORT || 5001;

const MONGODB = process.env.MONGODB_URI;

mongoose.connect(MONGODB).then(() => {
  console.log("Data base connnect successfully");
  app.listen(PORT, () => {
    console.log(`Server is running at localhost:${5001}`);
  });
});

app.use("/api/user", router);
