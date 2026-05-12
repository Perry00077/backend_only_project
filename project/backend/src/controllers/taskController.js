const {
  createTask,
  getTasksByUserId,
  getTaskById,
  updateTask,
  deleteTask
} = require("../models/taskModel");

const getMyTasks = async (req, res, next) => {
  try {
    const tasks = await getTasksByUserId(req.user.id);
    return res.status(200).json(tasks);
  } catch (error) {
    return next(error);
  }
};

const createMyTask = async (req, res, next) => {
  try {
    const { title, description = "", status = "pending" } = req.body;
    if (!title) {
      return res.status(400).json({ message: "Task title is required" });
    }

    const id = await createTask({
      title,
      description,
      status,
      userId: req.user.id
    });

    return res.status(201).json({
      message: "Task created",
      task: { id, title, description, status, user_id: req.user.id }
    });
  } catch (error) {
    return next(error);
  }
};

const updateMyTask = async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    const task = await getTaskById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (task.user_id !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized to update this task" });
    }

    const updatedTask = {
      id: taskId,
      title: req.body.title || task.title,
      description: req.body.description ?? task.description,
      status: req.body.status || task.status
    };
    await updateTask(updatedTask);
    return res.status(200).json({ message: "Task updated", task: updatedTask });
  } catch (error) {
    return next(error);
  }
};

const deleteMyTask = async (req, res, next) => {
  try {
    const taskId = Number(req.params.id);
    const task = await getTaskById(taskId);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    if (task.user_id !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized to delete this task" });
    }

    await deleteTask(taskId);
    return res.status(200).json({ message: "Task deleted" });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getMyTasks,
  createMyTask,
  updateMyTask,
  deleteMyTask
};
