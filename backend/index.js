const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const app = express();
const connectDB = require("./config/configDB");

require("dotenv").config();
connectDB();
app.use(express.json());

app.use(
  cors({
    origin: "*",
  }),
);

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.listen(8000);

module.exports = app;
