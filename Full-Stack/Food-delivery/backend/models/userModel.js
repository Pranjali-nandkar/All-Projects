const db = require("../config/db");

const add = (fname, lname, email, hash, user_type, address, callback) => {
  const sql = `INSERT INTO users (fname, lname, email, password, user_type, address) VALUES (?, ?, ?, ?, ?, ?)`;
  db.query(sql, [fname, lname, email, hash, user_type, address], callback);
};

const getByEmail = (email, callback) => {
  const sql = `SELECT * FROM users WHERE email = ?`;
  db.query(sql, [email], callback);
};

const getById = (userId, callback) => {
  const sql = `SELECT * FROM users WHERE user_id = ?`;
  db.query(sql, [userId], callback);
};

// ✅ NEW: Update user profile (only safe fields)
const updateUserById = async (userId, updatedData) => {
  const { fname, lname, address } = updatedData;

  const [result] = await db
    .promise()
    .query(
      `UPDATE users SET fname = ?, lname = ?, address = ? WHERE user_id = ?`,
      [fname, lname, address, userId]
    );

  return result;
};

module.exports = {
  add,
  getByEmail,
  getById,
  updateUserById, // ✅ make sure this is exported
};
