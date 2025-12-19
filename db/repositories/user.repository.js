// db/repositories/users.repository.js
import pool from "../../db.js"; // ⚡ import au lieu de require

// Créer un utilisateur
export async function createUser({ name, email, username, password }) {
  const result = await pool.query(
    `INSERT INTO users (name, email, username, password)
     VALUES ($1, $2, $3, $4)
     RETURNING *`,
    [name, email, username, password]
  );
  return result.rows[0];
}
