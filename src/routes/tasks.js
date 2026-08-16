// src/routes/tasks.js
//
// REST API for tasks:
//   GET    /api/tasks         list all tasks
//   POST   /api/tasks         add a task            body: { text }
//   PATCH  /api/tasks/:id     mark a task complete
//   DELETE /api/tasks/:id     remove a task

const express = require("express");
const store = require("../store");

const router = express.Router();

router.get("/", (req, res) => {
  res.json(store.listTasks());
});

router.post("/", (req, res) => {
  const { text } = req.body || {};
  if (!text || !String(text).trim()) {
    return res.status(400).json({ error: "text is required" });
  }
  const task = store.addTask(String(text).trim());
  res.status(201).json(task);
});

router.patch("/:id", (req, res) => {
  const task = store.completeTask(req.params.id);
  if (!task) return res.status(404).json({ error: "task not found" });
  res.json(task);
});

router.delete("/:id", (req, res) => {
  const ok = store.deleteTask(req.params.id);
  if (!ok) return res.status(404).json({ error: "task not found" });
  res.status(204).end();
});

module.exports = router;
