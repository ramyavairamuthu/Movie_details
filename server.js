const express = require("express");
const path = require("path");

const app = express();

// Load movies data file
const movies = require("./movies_metadata.json");

// Get all movies
app.get("/api/movies", (req, res) => {
  console.log("GET /api/movies");
  res.json({ data: movies });
});

// Express port logic
let port;
if (process.env.NODE_ENV === "production") {
  port = process.env.PORT || 3000;
  app.use(express.static(path.join(__dirname, "../build")));
  app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../build", "index.html"));
  });
} else {
  port = 3001;
}

// Start server
app.listen(port, () => {
  console.log("Server running on port", port);
});
