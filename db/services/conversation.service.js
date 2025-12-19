import * as conversationRepository from "../repositories/conversations.repository.js";

// ➕ Créer
export async function createConversationService() {
  return conversationRepository.createConversation();
}

// 📄 Tous
export async function getAllConversationsService() {
  return conversationRepository.getAllConversations();
}

// 📄 Par id
export async function getConversationByIdService(id) {
  return conversationRepository.getConversationById(id);
}

// ❌ Supprimer
export async function deleteConversationService(id) {
  return conversationRepository.deleteConversation(id);
}
