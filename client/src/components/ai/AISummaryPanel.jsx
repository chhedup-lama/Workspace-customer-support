import { useEffect } from 'react';
import useAppStore from '../../store/useAppStore';
import { api } from '../../api';

const CONFIDENCE_CLS = {
  High:   'text-status-low',
  Medium: 'text-status-medium',
  Low:    'text-status-critical',
};

const SENTIMENT_CLS = {
  'Very Negative': 'text-status-critical',
  'Negative':      'text-status-high',
  'Neutral':       'text-muted',
  'Anxious':       'text-status-medium',
  'Positive':      'text-status-low',
};

export default function AISummaryPanel({ conversationId }) {
  const {
    aiSummary, aiSummaryLoading, aiSummaryError,
    setAiSummary, setAiSummaryLoading, setAiSummaryError,
  } = useAppStore();

  useEffect(() => {
    if (!conversationId) return;
    setAiSummaryLoading(true);
    setAiSummaryError(null);
    api.aiSummary(conversationId)
      .then(data => setAiSummary(data))
      .catch(err => setAiSummaryError(err.message))
      .finally(() => setAiSummaryLoading(false));
  }, [conversationId]);

  return (
    <div className="border border-border rounded bg-surface mb-3 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-raised border-b border-border">
        <div className="flex items-center gap-1.5">
          <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-xs font-bold text-ink">Now Assist</span>
        </div>
        <span className="text-2xs text-muted">AI · Policy-grounded</span>
      </div>

      <div className="px-3 py-2.5">
        {aiSummaryLoading && (
          <div className="space-y-1.5">
            {[100, 80, 65].map(w => (
              <div key={w} className={`animate-pulse h-2.5 bg-canvas rounded`} style={{ width: `${w}%` }} />
            ))}
          </div>
        )}

        {aiSummaryError && (
          <p className="text-2xs text-status-critical">{aiSummaryError}</p>
        )}

        {aiSummary && !aiSummaryLoading && (
          <div className="space-y-2.5">
            {/* Summary */}
            <p className="text-xs text-ink leading-relaxed">{aiSummary.summary}</p>

            {/* Intent + Sentiment + Confidence */}
            <div className="grid grid-cols-3 gap-1.5 border-t border-divider pt-2">
              <div>
                <p className="section-label mb-0.5">Intent</p>
                <p className="text-xs font-semibold text-ink leading-tight">{aiSummary.intent}</p>
              </div>
              <div>
                <p className="section-label mb-0.5">Sentiment</p>
                <p className={`text-xs font-semibold leading-tight ${SENTIMENT_CLS[aiSummary.sentiment] || 'text-ink'}`}>
                  {aiSummary.sentiment}
                </p>
              </div>
              <div>
                <p className="section-label mb-0.5">Confidence</p>
                <p className={`text-xs font-semibold leading-tight ${CONFIDENCE_CLS[aiSummary.confidence] || 'text-ink'}`}>
                  {aiSummary.confidence}
                </p>
              </div>
            </div>

            {/* Next best action */}
            <div className="border-t border-divider pt-2">
              <p className="section-label mb-1">Recommended Action</p>
              <div className="flex gap-2">
                <div className="w-0.5 bg-primary rounded-full shrink-0" />
                <p className="text-xs text-ink leading-relaxed">{aiSummary.nextBestAction}</p>
              </div>
            </div>

            {/* Confidence reason */}
            <p className="text-2xs text-muted italic border-t border-divider pt-1.5">
              {aiSummary.confidenceReason}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
