const { pool } = require("../config/db");

const createTask = async ({ title, description, status, userId }) => {
  const [result] = await pool.query(
    "INSERT INTO tasks (title, description, status, user_id) VALUES (?, ?, ?, ?)",
    [title, description, status, userId]
  );
  return result.insertId;
};

const getTasksByUserId = async (userId) => {
  const [rows] = await pool.query("SELECT * FROM tasks WHERE user_id = ? ORDER BY id DESC", [userId]);
  return rows;
};

const getTaskById = async (id) => {
  const [rows] = await pool.query("SELECT * FROM tasks WHERE id = ?", [id]);
  return rows[0];
};

const updateTask = async ({ id, title, description, status }) => {
  await pool.query("UPDATE tasks SET title = ?, description = ?, status = ? WHERE id = ?", [
    title,
    description,
    status,
    id
  ]);
};

const deleteTask = async (id) => {
  await pool.query("DELETE FROM tasks WHERE id = ?", [id]);
};

const getAllTasksWithUsers = async () => {
  const [rows] = await pool.query(
    `SELECT t.id, t.title, t.description, t.status, t.user_id, u.name AS user_name, u.email AS user_email
     FROM tasks t
     JOIN users u ON u.id = t.user_id
     ORDER BY t.id DESC`
  );
  return rows;
};

module.exports = {
  createTask,
  getTasksByUserId,
  getTaskById,
  updateTask,
  deleteTask,
  getAllTasksWithUsers
};
