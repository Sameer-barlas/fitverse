import client from './client.js';

export function sendChatMessage(message, history = []) {
  return client.post('/chat', { message, history });
}

export function getChatSuggestions() {
  return client.get('/chat/suggestions');
}
