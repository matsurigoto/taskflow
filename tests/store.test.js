// tests/store.test.js
//
// Covers src/store.js using Node's built-in test runner (node --test).
// Uses a throwaway data file so these tests never touch data/tasks.json.
//
// Run with: npm test
//
// NOTE: only store.js is covered here. src/routes/tasks.js (the HTTP
// layer) has no tests yet — that's one of the workshop lab exercises.

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const store = require("../src/store");

function tempDataFile() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "taskflow-test-"));
  return path.join(dir, "tasks.json");
}

test("listTasks returns an empty array when the file does not exist yet", () => {
  const file = tempDataFile();
  assert.deepEqual(store.listTasks(file), []);
});

test("addTask appends a new task with an incrementing id", () => {
  const file = tempDataFile();
  const first = store.addTask("Buy milk", file);
  const second = store.addTask("Walk the dog", file);

  assert.equal(first.id, 1);
  assert.equal(second.id, 2);
  assert.equal(first.completed, false);

  const tasks = store.listTasks(file);
  assert.equal(tasks.length, 2);
  assert.equal(tasks[1].text, "Walk the dog");
});

test("completeTask marks a task as completed", () => {
  const file = tempDataFile();
  const task = store.addTask("Buy milk", file);

  const updated = store.completeTask(task.id, file);

  assert.equal(updated.completed, true);
  assert.equal(store.listTasks(file)[0].completed, true);
});

test("completeTask returns null for an unknown id", () => {
  const file = tempDataFile();
  const result = store.completeTask(999, file);
  assert.equal(result, null);
});
