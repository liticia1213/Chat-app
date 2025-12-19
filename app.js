import express from "express";

// ⚡ Import des routes
import usersRoutes from "./db/routes/users.routes.js";
import conversationRoutes from "./db/routes/conversations.routes.js";
import messageRoutes from "./db/routes/messages.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware pour parser le JSON
app.use(express.json());

// ➕ Routes
app.use("/users", usersRoutes);
app.use("/conversations", conversationRoutes);
app.use("/messages", messageRoutes);

// ⚡ Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
