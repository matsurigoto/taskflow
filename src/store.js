// src/store.js
//
// Very small JSON-file-backed data store for tasks. Kept intentionally
// simple (no database) so the whole project stays easy to read in one
// sitting. Both the web server (src/server.js) and the CLI (src/cli.js)
// use this same module, so a task added from one shows up in the other.

const fs = require("fs");
const path = require("path");

const DEFAULT_DATA_FILE = path.join(__dirname, "..", "data", "tasks.json");

function loadTasks(dataFile = DEFAULT_DATA_FILE) {
  if (!fs.existsSync(dataFile)) {
    return [];
  }
  const raw = fs.readFileSync(dataFile, "utf-8");
  if (!raw.trim()) return [];
  return JSON.parse(raw);
}

function saveTasks(tasks, dataFile = DEFAULT_DATA_FILE) {
  fs.writeFileSync(dataFile, JSON.stringify(tasks, null, 2) + "\n");
}

function nextId(tasks) {
  return tasks.reduce((max, t) => Math.max(max, t.id), 0) + 1;
}

function listTasks(dataFile = DEFAULT_DATA_FILE) {
  return loadTasks(dataFile);
}

function addTask(text, dataFile = DEFAULT_DATA_FILE) {
  const tasks = loadTasks(dataFile);
  const task = {
    id: nextId(tasks),
    text: String(text),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  saveTasks(tasks, dataFile);
  return task;
}

function completeTask(id, dataFile = DEFAULT_DATA_FILE) {
  const tasks = loadTasks(dataFile);
  const task = tasks.find((t) => t.id === Number(id));
  if (!task) return null;
  task.completed = true;
  saveTasks(tasks, dataFile);
  return task;
}

function deleteTask(id, dataFile = DEFAULT_DATA_FILE) {
  const tasks = loadTasks(dataFile);
  const index = tasks.findIndex((t) => t.id === Number(id));
  if (index === -1) return false;
  tasks.splice(index, 1);
  saveTasks(tasks, dataFile);
  return true;
}

module.exports = {
  DEFAULT_DATA_FILE,
  loadTasks,
  saveTasks,
  listTasks,
  addTask,
  completeTask,
  deleteTask,
};
