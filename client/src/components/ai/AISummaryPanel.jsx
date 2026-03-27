import { useEffect } from 'react';
import useAppStore from '../../store/useAppStore';
import { api } from '../../api';

const SENTIMENT_COLOR = {
  'Very Negative': 'text-red-600',
  'Negative':      'text-orange-600',
  'Neutral':       'text-gray-500',
  'Anxious':       'text-yellow-600',
  'Positive':      'text-green-600',
};

const CONFIDENCE_COLOR = {
  High:   'text-green-700 bg-green-50 border-green-200',
  Medium: 'text-yellow-700 bg-yellow-50 border-yellow-200',
  Low:    'text-red-700 bg-red-50 border-red-200',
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
    <div className="panel mb-3">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-accent rounded flex items-center justify-center shrink-0">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-navy">AI Summary</span>
        </div>
        <span className="text-xs text-muted">Auto-generated · Policy-grounded</span>
      </div>

      {aiSummaryLoading && (
        <div className="space-y-2">
          <div className="animate-pulse h-4 bg-border rounded w-full" />
          <div className="animate-pulse h-4 bg-border rounded w-4/5" />
          <div className="animate-pulse h-4 bg-border rounded w-3/5" />
        </div>
      )}

      {aiSummaryError && (
        <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2">
          {aiSummaryError}
        </div>
      )}

      {aiSummary && !aiSummaryLoading && (
        <div className="space-y-3">
          {/* Summary text */}
          <p className="text-sm text-navy leading-relaxed">{aiSummary.summary}</p>

          {/* Intent + Sentiment */}
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-1.5 bg-white border border-border rounded-lg px-2.5 py-1.5">
              <span className="text-xs text-muted font-semibold">Intent</span>
              <span className="text-xs font-bold text-navy">{aiSummary.intent}</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white border border-border rounded-lg px-2.5 py-1.5">
              <span className="text-xs text-muted font-semibold">Sentiment</span>
              <span className={`text-xs font-bold ${SENTIMENT_COLOR[aiSummary.sentiment] || 'text-navy'}`}>
                {aiSummary.sentiment}
              </span>
            </div>
          </div>

          {/* Confidence */}
          <div className={`flex items-start gap-2 text-xs px-2.5 py-2 rounded-lg border ${CONFIDENCE_COLOR[aiSummary.confidence] || ''}`}>
            <span className="font-bold shrink-0">Confidence: {aiSummary.confidence}</span>
            <span>{aiSummary.confidenceReason}</span>
          </div>

          {/* Next best action */}
          <div className="bg-white border border-accent/30 rounded-lg p-3">
            <p className="text-xs font-bold text-accent uppercase tracking-wide mb-1">Next Best Action</p>
            <p className="text-sm text-navy">{aiSummary.nextBestAction}</p>
          </div>
        </div>
      )}
    </div>
  );
}
