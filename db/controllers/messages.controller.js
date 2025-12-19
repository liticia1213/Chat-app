// db/controllers/messages.controller.js
import { createMessages as createMessageService, getMessagesByConversationIds, deleteMessageById } from "../services/message.service.js";

// ➕ Créer un message
export async function createMessageController(req, res) {  // nom du controller
  try {
    const message = await createMessageService(req.body); // appel de la fonction du service
    res.status(201).json(message);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

// Récupérer tous les messages
export async function getAllMessagesController(req, res) {
  try {
    const messages = await getMessagesByConversationIds(); // appel du service
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

// Supprimer un message
export async function deleteMessageController(req, res) {
  try {
    const message = await deleteMessageById(req.params.id);
    if (!message) return res.status(404).json({ error: "Message not found" });
    res.json({ message: "Message deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
