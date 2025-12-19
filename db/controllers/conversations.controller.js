import {
  createConversationService,
  getAllConversationsService,
  getConversationByIdService,
  deleteConversationService
} from "../services/conversation.service.js";

export async function createConversationController(req, res) {
  try {
    const conversation = await createConversationService();
    res.status(201).json(conversation);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAllConversationsController(req, res) {
  try {
    const conversations = await getAllConversationsService();
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function getConversationByIdController(req, res) {
  try {
    const conv = await getConversationByIdService(req.params.id);
    if (!conv) return res.status(404).json({ error: "Conversation not found" });
    res.json(conv);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function deleteConversationController(req, res) {
  try {
    const conv = await deleteConversationService(req.params.id);
    if (!conv) return res.status(404).json({ error: "Conversation not found" });
    res.json({ message: "Conversation deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
