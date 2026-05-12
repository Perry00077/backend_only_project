const express = require("express");
const {
  getMyTasks,
  createMyTask,
  updateMyTask,
  deleteMyTask
} = require("../controllers/taskController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.use(protect);
router.get("/", getMyTasks);
router.post("/", createMyTask);
router.put("/:id", updateMyTask);
router.delete("/:id", deleteMyTask);

module.exports = router;
