import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import "./models/Author.js";
import "./models/Book.js";
import { getBooks } from "./controllers/booksController.js";

const app = express();

app.get("/api/books", getBooks);

app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

const port = process.env.PORT || 3000;
const uri = process.env.MONGODB_URI;

async function start() {
  await mongoose.connect(uri);
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

start();
