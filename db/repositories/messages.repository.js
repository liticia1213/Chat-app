import pool from "../../db.js";

export async function createMessage({ conversation_id, sender_id, content }) {
  const result = await pool.query(
    `INSERT INTO messages (conversation_id, sender_id, content)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [conversation_id, sender_id, content]
  );
  return result.rows[0];
}

export async function getMessagesByConversationId(conversationId) {
  const result = await pool.query(
    `SELECT * FROM messages WHERE conversation_id = $1`,
    [conversationId]
  );
  return result.rows;
}

// ⚡ Nouvelle fonction pour supprimer un message
export async function deleteMessageById(id) {
  const result = await pool.query(
    `DELETE FROM messages WHERE id = $1 RETURNING *`,
    [id]
  );
  return result.rows[0];
}
