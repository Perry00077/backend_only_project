const { getAllUsers } = require("../models/userModel");
const { getAllTasksWithUsers } = require("../models/taskModel");

const getDashboardStats = async (req, res, next) => {
  try {
    const users = await getAllUsers();
    const tasks = await getAllTasksWithUsers();

    const completedTasks = tasks.filter((task) => task.status === "completed").length;
    const pendingTasks = tasks.filter((task) => task.status === "pending").length;
    const inProgressTasks = tasks.filter((task) => task.status === "in-progress").length;

    return res.status(200).json({
      totalUsers: users.length,
      totalTasks: tasks.length,
      completedTasks,
      pendingTasks,
      inProgressTasks,
      recentUsers: users.slice(0, 5),
      recentTasks: tasks.slice(0, 10)
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getDashboardStats
};
