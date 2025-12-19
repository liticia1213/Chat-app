import pool from "../../db.js";

export async function createConversation() {
  const result = await pool.query(
    "INSERT INTO conversations DEFAULT VALUES RETURNING *"
  );
  return result.rows[0];
}

export async function getAllConversations() {
  const result = await pool.query("SELECT * FROM conversations ORDER BY id DESC");
  return result.rows;
}

export async function getConversationById(id) {
  const result = await pool.query(
    "SELECT * FROM conversations WHERE id = $1",
    [id]
  );
  return result.rows[0];
}

export async function deleteConversation(id) {
  const result = await pool.query(
    "DELETE FROM conversations WHERE id = $1 RETURNING *",
    [id]
  );
  return result.rows[0];
}
