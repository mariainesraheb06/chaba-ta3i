// server/src/index.ts
import express from "express";

// Creates the Express application — this object represents your entire server.
const app = express();
const PORT = 3000;

// This lets Express automatically parse incoming JSON request bodies
// (needed for later when the frontend sends data like { name, pillar }).
app.use(express.json());

// A route: when someone visits GET /health, respond with a simple status object.
// This is a common pattern to quickly check "is my server alive?"
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Starts the server listening on PORT, and logs a message once it's ready.
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});