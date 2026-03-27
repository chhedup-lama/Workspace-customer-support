const BASE = '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || res.statusText);
  }
  return res.json();
}

export const api = {
  getConversations: () => request('/conversations'),
  getConversation: (id) => request(`/conversations/${id}`),
  getCustomer: (id) => request(`/customers/${id}`),
  getUsers: () => request('/users'),
  getCodes: () => request('/users/codes/disposition'),
  aiSummary: (conversationId) =>
    request('/ai/summary', { method: 'POST', body: JSON.stringify({ conversationId }) }),
  aiReplyAssist: (conversationId, userRole) =>
    request('/ai/reply-assist', { method: 'POST', body: JSON.stringify({ conversationId, userRole }) }),
};
