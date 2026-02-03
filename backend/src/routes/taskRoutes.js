const express = require("express");
const router = express.Router();

const {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const authMiddleware = require("../middleware/authMiddleware");

// CREATE task
router.post("/", authMiddleware, createTask);

// GET all tasks
router.get("/", authMiddleware, getTasks);

// UPDATE task ✅ (THIS WAS MISSING OR WRONG)
router.patch("/:id", authMiddleware, updateTask);

// DELETE task
router.delete("/:id", authMiddleware, deleteTask);

module.exports = router;

