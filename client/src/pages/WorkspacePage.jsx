import { useEffect } from 'react';
import useAppStore from '../store/useAppStore';
import { api } from '../api';
import OwnershipBar from '../components/workspace/OwnershipBar';
import MessageThread from '../components/workspace/MessageThread';
import ReplyComposer from '../components/workspace/ReplyComposer';
import AISummaryPanel from '../components/ai/AISummaryPanel';
import CustomerPanel from '../components/customer/CustomerPanel';
import { ChannelBadge } from '../components/shared/Badge';

export default function WorkspacePage({ conversationId }) {
  const {
    activeConversation, activeConversationLoading, activeCustomer,
    setActiveConversation, setActiveCustomer, setActiveConversationLoading,
    clearActiveConversation,
  } = useAppStore();

  useEffect(() => {
    if (!conversationId) return;
    clearActiveConversation();
    setActiveConversationLoading(true);

    api.getConversation(conversationId)
      .then(conv => {
        setActiveConversation(conv);
        return api.getCustomer(conv.customerId);
      })
      .then(customer => setActiveCustomer(customer))
      .catch(console.error)
      .finally(() => setActiveConversationLoading(false));
  }, [conversationId]);

  if (!conversationId) {
    return (
      <div className="flex-1 flex items-center justify-center bg-page">
        <div className="text-center">
          <div className="w-16 h-16 bg-white border border-border rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-muted">Select a conversation to get started</p>
        </div>
      </div>
    );
  }

  if (activeConversationLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-page">
        <div className="flex items-center gap-3 text-muted">
          <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading conversation...</span>
        </div>
      </div>
    );
  }

  if (!activeConversation) return null;

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Main conversation area */}
      <div className="flex-1 flex flex-col overflow-hidden bg-white">
        {/* Ownership / status bar */}
        <OwnershipBar conversation={activeConversation} />

        {/* Subject bar */}
        <div className="px-5 py-3 border-b border-border bg-white flex items-center gap-3">
          <ChannelBadge channel={activeConversation.channel} />
          <h1 className="text-sm font-bold text-navy flex-1 truncate">{activeConversation.subject}</h1>
          <span className="text-xs text-muted">{activeConversation.id}</span>
        </div>

        {/* Message thread */}
        <MessageThread
          transcript={activeConversation.transcript}
          channel={activeConversation.channel}
        />

        {/* Internal notes (collapsed summary) */}
        {activeConversation.internalNotes?.length > 0 && (
          <div className="border-t border-border bg-amber-50 px-5 py-2.5">
            <p className="text-xs font-bold text-amber-700 mb-1">
              Internal Notes ({activeConversation.internalNotes.length})
            </p>
            <div className="space-y-1.5">
              {activeConversation.internalNotes.map((note, i) => (
                <div key={i} className="text-xs text-amber-900 leading-relaxed">
                  <span className="font-semibold">{note.authorName}: </span>
                  {note.note}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reply composer */}
        <ReplyComposer conversation={activeConversation} />
      </div>

      {/* Right panel */}
      <aside className="w-80 shrink-0 border-l border-border bg-page overflow-y-auto p-4">
        <AISummaryPanel conversationId={activeConversation.id} />
        <CustomerPanel customer={activeCustomer} />
      </aside>
    </div>
  );
}
