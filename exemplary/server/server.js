const express = require("express");
const path = require("path");
const app = express();
const PORT = 3001;

// Serve all static files from the repo root (where server.js is located)
app.use(express.static(__dirname));

// Optional API health check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is working!" });
});

// Default route for / (homepage)
// If index.html exists at the root, this is not strictly necessary, but
// it is a good fallback.
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Optional: catch-all for client-side routing (for SPAs only)
// app.get("*", (req, res) => {
//   res.sendFile(path.join(__dirname, "index.html"));
// });

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
