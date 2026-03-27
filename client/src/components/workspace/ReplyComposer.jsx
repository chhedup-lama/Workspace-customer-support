import { useState } from 'react';
import useAppStore from '../../store/useAppStore';
import { api } from '../../api';

export default function ReplyComposer({ conversation }) {
  const {
    currentUser,
    composerText, setComposerText,
    replyAssist, replyAssistLoading, replyAssistError,
    setReplyAssist, setReplyAssistLoading, setReplyAssistError,
  } = useAppStore();

  const [showAssist, setShowAssist] = useState(false);

  async function handleReplyAssist() {
    setShowAssist(true);
    setReplyAssistLoading(true);
    setReplyAssistError(null);
    try {
      const data = await api.aiReplyAssist(conversation.id, currentUser.role);
      setReplyAssist(data);
    } catch (err) {
      setReplyAssistError(err.message);
    } finally {
      setReplyAssistLoading(false);
    }
  }

  function useReply(text) {
    setComposerText(text);
    setShowAssist(false);
  }

  return (
    <div className="border-t border-border bg-surface shrink-0">
      {/* AI Assist panel */}
      {showAssist && (
        <div className="border-b border-border bg-primary-light px-4 py-3">
          <div className="flex items-center justify-between mb-2.5">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-xs font-bold text-primary">AI Reply Suggestions</span>
              <span className="text-2xs text-muted">· Grounded in Lumora policy</span>
            </div>
            <button onClick={() => setShowAssist(false)} className="text-muted hover:text-ink text-base leading-none">×</button>
          </div>

          {replyAssistLoading && (
            <div className="flex items-center gap-2 text-xs text-muted py-1">
              <div className="w-3.5 h-3.5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              Generating suggestions...
            </div>
          )}

          {replyAssistError && (
            <p className="text-xs text-status-critical">{replyAssistError}</p>
          )}

          {replyAssist && !replyAssistLoading && (
            <div className="space-y-2">
              {replyAssist.replies?.map((reply, idx) => (
                <div key={idx} className="bg-surface border border-border rounded p-2.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-2xs font-bold text-primary uppercase tracking-wide">{reply.label}</span>
                    <button onClick={() => useReply(reply.text)} className="btn-primary text-2xs px-2 py-0.5">
                      Use reply
                    </button>
                  </div>
                  <p className="text-xs text-ink leading-relaxed">{reply.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Composer */}
      <div className="px-4 py-2.5">
        {/* Toolbar row */}
        <div className="flex items-center gap-2 mb-1.5">
          <span className="section-label">Reply via</span>
          <span className="text-2xs font-semibold text-subtle">{conversation.channel}</span>
          <div className="flex-1" />
          <button
            onClick={handleReplyAssist}
            disabled={replyAssistLoading}
            className="flex items-center gap-1 text-2xs font-semibold text-primary hover:text-primary-hover transition-colors disabled:opacity-50"
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            AI Reply Assist
          </button>
        </div>

        {/* Text area */}
        <textarea
          value={composerText}
          onChange={e => setComposerText(e.target.value)}
          placeholder="Type your reply..."
          rows={3}
          className="input w-full resize-none text-xs"
        />

        {/* Send row */}
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-2xs text-muted">{composerText.length} chars</span>
          <div className="flex gap-1.5">
            <button className="btn-secondary">Save Draft</button>
            <button className="btn-primary" disabled={!composerText.trim()}>
              Send Reply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
