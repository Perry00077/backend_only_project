const { pool } = require("../config/db");

const findUserByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

const createUser = async ({ name, email, password, role = "user" }) => {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
    [name, email, password, role]
  );
  return result.insertId;
};

const getAllUsers = async () => {
  const [rows] = await pool.query("SELECT id, name, email, role FROM users ORDER BY id DESC");
  return rows;
};

module.exports = {
  findUserByEmail,
  createUser,
  getAllUsers
};
