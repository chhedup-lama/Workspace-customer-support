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
    <div className="border-t border-border bg-white">
      {/* Reply assist panel */}
      {showAssist && (
        <div className="border-b border-border px-5 py-4 bg-accent-light">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 bg-accent rounded flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
              <span className="text-sm font-bold text-navy">AI Reply Assist</span>
              <span className="text-xs text-muted">Grounded in Lumora policy</span>
            </div>
            <button onClick={() => setShowAssist(false)} className="text-muted hover:text-navy text-lg leading-none">×</button>
          </div>

          {replyAssistLoading && (
            <div className="flex items-center gap-2 text-sm text-muted py-2">
              <div className="w-4 h-4 border-2 border-accent border-t-transparent rounded-full animate-spin" />
              Generating reply suggestions...
            </div>
          )}

          {replyAssistError && (
            <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
              {replyAssistError}
            </div>
          )}

          {replyAssist && !replyAssistLoading && (
            <div className="space-y-2">
              {replyAssist.replies?.map((reply, idx) => (
                <div key={idx} className="bg-white border border-border rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-accent uppercase tracking-wide">{reply.label}</span>
                    <button
                      onClick={() => useReply(reply.text)}
                      className="text-xs btn-primary px-3 py-1"
                    >
                      Use this reply
                    </button>
                  </div>
                  <p className="text-sm text-navy leading-relaxed">{reply.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Composer */}
      <div className="px-5 py-3">
        <div className="border border-border rounded-xl overflow-hidden focus-within:ring-1 focus-within:ring-accent">
          {/* Toolbar */}
          <div className="flex items-center gap-2 px-3 py-2 border-b border-border bg-page">
            <span className="text-xs font-semibold text-muted">Replying via</span>
            <span className="text-xs font-bold text-navy">{conversation.channel}</span>
            <div className="flex-1" />
            <button
              onClick={handleReplyAssist}
              disabled={replyAssistLoading}
              className="flex items-center gap-1.5 text-xs font-semibold text-accent hover:text-accent-hover transition-colors disabled:opacity-50"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              AI Reply Assist
            </button>
          </div>

          {/* Text area */}
          <textarea
            value={composerText}
            onChange={e => setComposerText(e.target.value)}
            placeholder="Type your reply to the customer..."
            rows={4}
            className="w-full px-4 py-3 text-sm text-navy placeholder:text-muted resize-none focus:outline-none"
          />

          {/* Send bar */}
          <div className="flex items-center justify-between px-3 py-2 border-t border-border bg-page">
            <span className="text-xs text-muted">{composerText.length} characters</span>
            <div className="flex gap-2">
              <button className="btn-secondary text-xs px-3 py-1.5">Save Draft</button>
              <button
                className="btn-primary text-xs px-4 py-1.5"
                disabled={!composerText.trim()}
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
