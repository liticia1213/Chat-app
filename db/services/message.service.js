// db/services/message.service.js
import { createMessage, getMessagesByConversationId, deleteMessageById as deleteMessageFromRepo } from "../repositories/messages.repository.js";

export async function createMessages(messageData) {
  const { conversation_id, sender_id, content } = messageData;

  if (!conversation_id || !sender_id || !content) {
    throw new Error("Missing required fields");
  }

  return createMessage({
    conversation_id,
    sender_id,
    content,
  });
}

export async function getMessagesByConversationIds(conversationId) {
  if (!conversationId) {
    throw new Error("Conversation id is required");
  }
  return getMessagesByConversationId(conversationId);
}

export async function deleteMessageById(id) {
  if (!id) throw new Error("Message id is required");
  return deleteMessageFromRepo(id);
}
