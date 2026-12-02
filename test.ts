import "dotenv/config";
import express from "express";
import dbConnect from "./lib/dbConnect";

const app = express();

dbConnect().then(() => {
  app.listen(3000, () => console.log("Server running on port 3000"));
});