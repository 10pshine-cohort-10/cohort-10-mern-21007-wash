const express = require("express");
const cors = require("cors");
const app = express();

app.use(express.json());

app.use(
  cors({
    orgin: "*",
  }),
);

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.listen(8000);

module.exports = app;
