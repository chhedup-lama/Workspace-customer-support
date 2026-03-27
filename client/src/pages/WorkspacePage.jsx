import { useEffect, useState } from 'react';
import useAppStore from '../store/useAppStore';
import { api } from '../api';
import OwnershipBar from '../components/workspace/OwnershipBar';
import MessageThread from '../components/workspace/MessageThread';
import ReplyComposer from '../components/workspace/ReplyComposer';
import AISummaryPanel from '../components/ai/AISummaryPanel';
import CustomerPanel from '../components/customer/CustomerPanel';
import { ChannelBadge } from '../components/shared/Badge';

const TABS = ['Conversation', 'Internal Notes', 'Activity'];

export default function WorkspacePage({ conversationId }) {
  const {
    activeConversation, activeConversationLoading, activeCustomer,
    setActiveConversation, setActiveCustomer, setActiveConversationLoading,
    clearActiveConversation,
  } = useAppStore();

  const [tab, setTab] = useState('Conversation');

  useEffect(() => {
    if (!conversationId) return;
    clearActiveConversation();
    setTab('Conversation');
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
      <div className="flex-1 flex items-center justify-center bg-canvas">
        <div className="text-center">
          <div className="w-12 h-12 bg-surface border border-border rounded-lg flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6 text-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <p className="text-xs font-semibold text-muted">Select a case from the queue</p>
        </div>
      </div>
    );
  }

  if (activeConversationLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-canvas">
        <div className="flex items-center gap-2 text-muted">
          <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <span className="text-xs">Loading case...</span>
        </div>
      </div>
    );
  }

  if (!activeConversation) return null;

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Main area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Case title bar */}
        <div className="bg-surface border-b border-border px-4 py-2 flex items-center gap-3 shrink-0">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <span className="text-2xs font-bold text-primary">{activeConversation.id}</span>
              <ChannelBadge channel={activeConversation.channel} />
              <span className="text-2xs text-muted">· {activeConversation.queue}</span>
            </div>
            <h1 className="text-sm font-bold text-ink truncate">{activeConversation.subject}</h1>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button className="btn-secondary">Save</button>
            <button className="btn-secondary">Show NPS</button>
            <button className="btn-primary">Create Work Order</button>
          </div>
        </div>

        {/* Ownership bar */}
        <OwnershipBar conversation={activeConversation} />

        {/* Tab nav */}
        <div className="bg-surface border-b border-border flex items-center px-4 shrink-0">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={tab === t ? 'nav-tab-active' : 'nav-tab'}
            >
              {t}
              {t === 'Internal Notes' && activeConversation.internalNotes?.length > 0 && (
                <span className="ml-1 text-2xs bg-canvas text-muted rounded px-1">
                  {activeConversation.internalNotes.length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab content */}
        {tab === 'Conversation' && (
          <>
            <MessageThread transcript={activeConversation.transcript} />
            <ReplyComposer conversation={activeConversation} />
          </>
        )}

        {tab === 'Internal Notes' && (
          <div className="flex-1 overflow-y-auto px-4 py-3 bg-canvas">
            {activeConversation.internalNotes?.length > 0 ? (
              <div className="space-y-2">
                {activeConversation.internalNotes.map((note, i) => (
                  <div key={i} className="card p-3">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-semibold text-ink">{note.authorName}</span>
                      <span className="text-2xs text-muted">
                        {new Date(note.timestamp).toLocaleString('en-GB', {
                          day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-xs text-subtle leading-relaxed">{note.note}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted text-center mt-8">No internal notes</p>
            )}
          </div>
        )}

        {tab === 'Activity' && (
          <div className="flex-1 overflow-y-auto px-4 py-3 bg-canvas">
            <div className="space-y-2">
              {[...activeConversation.transcript].reverse().map((msg, i) => (
                <div key={i} className="flex items-start gap-2.5 text-2xs text-subtle">
                  <span className="text-muted shrink-0 w-24">
                    {new Date(msg.timestamp).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="font-semibold text-ink shrink-0">{msg.senderName}</span>
                  <span className="truncate">{msg.message.slice(0, 80)}{msg.message.length > 80 ? '…' : ''}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right rail */}
      <aside className="w-72 shrink-0 border-l border-border bg-canvas overflow-y-auto p-3 space-y-3">
        {/* Pending action */}
        {activeConversation.pendingAction && (
          <div className="border border-border rounded bg-surface overflow-hidden">
            <div className="px-3 py-2 bg-raised border-b border-border">
              <span className="section-label">Pending Action</span>
            </div>
            <p className="px-3 py-2 text-2xs text-subtle leading-relaxed">
              {activeConversation.pendingAction}
            </p>
          </div>
        )}

        <AISummaryPanel conversationId={activeConversation.id} />
        <CustomerPanel customer={activeCustomer} />
      </aside>
    </div>
  );
}
