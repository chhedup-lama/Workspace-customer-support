import { create } from 'zustand';

const USERS = [
  { id: 'AGT-014', name: 'James Okafor', role: 'Agent', avatar: 'JO' },
  { id: 'AGT-009', name: 'Priya Sharma', role: 'Agent', avatar: 'PS' },
  { id: 'AGT-022', name: 'Tom Walsh', role: 'Agent', avatar: 'TW' },
  { id: 'AGT-011', name: 'Lisa Park', role: 'Agent', avatar: 'LP' },
  { id: 'SUP-003', name: 'Sandra Williams', role: 'Supervisor', avatar: 'SW' },
  { id: 'SPE-007', name: 'David Ng', role: 'Specialist — Billing', avatar: 'DN' },
  { id: 'SPE-002', name: 'Karen Fox', role: 'Specialist — Fraud & Security', avatar: 'KF' },
];

const useAppStore = create((set, get) => ({
  // ── Current user (role switcher) ──
  currentUser: USERS[0],
  availableUsers: USERS,
  setCurrentUser: (user) => set({ currentUser: user }),

  // ── Conversations ──
  conversations: [],
  conversationsLoading: false,
  setConversations: (conversations) => set({ conversations }),
  setConversationsLoading: (loading) => set({ conversationsLoading: loading }),

  // ── Active conversation ──
  activeConversation: null,
  activeCustomer: null,
  activeConversationLoading: false,
  setActiveConversation: (conv) => set({ activeConversation: conv }),
  setActiveCustomer: (cust) => set({ activeCustomer: cust }),
  setActiveConversationLoading: (loading) => set({ activeConversationLoading: loading }),

  // ── AI state ──
  aiSummary: null,
  aiSummaryLoading: false,
  aiSummaryError: null,
  setAiSummary: (summary) => set({ aiSummary: summary, aiSummaryError: null }),
  setAiSummaryLoading: (loading) => set({ aiSummaryLoading: loading }),
  setAiSummaryError: (error) => set({ aiSummaryError: error }),

  replyAssist: null,
  replyAssistLoading: false,
  replyAssistError: null,
  setReplyAssist: (data) => set({ replyAssist: data, replyAssistError: null }),
  setReplyAssistLoading: (loading) => set({ replyAssistLoading: loading }),
  setReplyAssistError: (error) => set({ replyAssistError: error }),

  // ── Composer ──
  composerText: '',
  setComposerText: (text) => set({ composerText: text }),

  // ── Clear active conversation ──
  clearActiveConversation: () => set({
    activeConversation: null,
    activeCustomer: null,
    aiSummary: null,
    aiSummaryLoading: false,
    aiSummaryError: null,
    replyAssist: null,
    replyAssistLoading: false,
    replyAssistError: null,
    composerText: '',
  }),
}));

export default useAppStore;
