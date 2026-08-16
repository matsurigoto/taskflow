#!/usr/bin/env node
// src/cli.js
//
// Tiny command-line interface for TaskFlow. Reads and writes the same
// data/tasks.json file used by the web server, so `taskflow add` and the
// web UI stay in sync.
//
// Usage:
//   taskflow list
//   taskflow add "Buy milk"
//   taskflow done <id>
//
// NOTE: there is intentionally no --version flag yet — that's one of the
// workshop lab exercises (see the hands-on lab handout).

const store = require("./store");

function printUsage() {
  console.log(`TaskFlow CLI

Usage:
  taskflow list             List all tasks
  taskflow add <text>       Add a new task
  taskflow done <id>        Mark a task as complete
`);
}

function main(argv) {
  const [command, ...rest] = argv;

  switch (command) {
    case "list": {
      const tasks = store.listTasks();
      if (tasks.length === 0) {
        console.log("No tasks yet. Add one with: taskflow add \"...\"");
        return;
      }
      for (const t of tasks) {
        const box = t.completed ? "[x]" : "[ ]";
        console.log(`${box} #${t.id} ${t.text}`);
      }
      return;
    }
    case "add": {
      const text = rest.join(" ");
      if (!text.trim()) {
        console.error("Error: please provide task text, e.g. taskflow add \"Buy milk\"");
        process.exitCode = 1;
        return;
      }
      const task = store.addTask(text.trim());
      console.log(`Added #${task.id}: ${task.text}`);
      return;
    }
    case "done": {
      const id = rest[0];
      const task = store.completeTask(id);
      if (!task) {
        console.error(`Error: no task with id ${id}`);
        process.exitCode = 1;
        return;
      }
      console.log(`Completed #${task.id}: ${task.text}`);
      return;
    }
    default: {
      printUsage();
      if (command && command !== "help") process.exitCode = 1;
    }
  }
}

main(process.argv.slice(2));
