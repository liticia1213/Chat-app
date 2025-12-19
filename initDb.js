import fs from "fs";
import pool from "./db.js";
import path from "path";

async function initDB() {
  try {
    // Chemin vers le fichier init.sql
    const sqlPath = path.join(process.cwd(), "init.sql"); 
    const sql = fs.readFileSync(sqlPath, "utf8");
    await pool.query(sql);
    console.log("Base de données initialisée avec succès");
    process.exit(0);
  } catch (error) {
    console.error("Erreur lors de l'initialisation :", error.message);
    process.exit(1);
  }
}

initDB();
