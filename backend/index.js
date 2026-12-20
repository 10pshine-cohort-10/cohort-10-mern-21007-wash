require("dotenv").config();

const express = require("express");
const cors = require("cors");
const pinoHttp = require("pino-http");

const logger = require("./config/logger");
const connectDB = require("./config/configDB");
const authRoutes = require("./routes/auth.routes");
const notesRoutes = require("./routes/notes.routes");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");

const app = express();

connectDB();

app.use(express.json());
app.use(cors({ origin: "*" }));
app.use(pinoHttp({ logger }));

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.use("/", authRoutes);
app.use("/", notesRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 8000;

if (require.main === module) {
  app.listen(PORT, () => {
    logger.info(`Server listening on port ${PORT}`);
  });
}

module.exports = app;
