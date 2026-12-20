const notFound = (req, res) => {
  res.status(404).json({ error: true, message: "Route not found" });
};

module.exports = notFound;
