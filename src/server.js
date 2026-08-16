// src/server.js
//
// Entry point for the web app. Serves the static frontend from public/
// and mounts the tasks API under /api/tasks.

const path = require("path");
const express = require("express");
const tasksRouter = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "public")));
app.use("/api/tasks", tasksRouter);

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`TaskFlow running at http://localhost:${PORT}`);
  });
}

module.exports = app;
