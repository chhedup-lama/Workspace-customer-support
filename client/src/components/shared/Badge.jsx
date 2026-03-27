// Dot colours only — no filled backgrounds
const SENTIMENT_DOT = {
  'Very Negative': 'bg-status-critical',
  'Negative':      'bg-status-high',
  'Neutral':       'bg-muted',
  'Anxious':       'bg-status-medium',
  'Positive':      'bg-status-low',
};

const SENTIMENT_TEXT = {
  'Very Negative': 'text-status-critical',
  'Negative':      'text-status-high',
  'Neutral':       'text-muted',
  'Anxious':       'text-status-medium',
  'Positive':      'text-status-low',
};

const PRIORITY_DOT = {
  Critical: 'bg-status-critical',
  High:     'bg-status-high',
  Medium:   'bg-status-medium',
  Low:      'bg-status-low',
};

const PRIORITY_TEXT = {
  Critical: 'text-status-critical font-bold',
  High:     'text-status-high font-semibold',
  Medium:   'text-status-medium',
  Low:      'text-muted',
};

const SLA_STYLE = {
  'BREACHED':   'text-status-critical font-semibold',
  'AT RISK':    'text-status-high font-semibold',
  'ON TRACK':   'text-status-low',
};

const STATE_STYLE = {
  'Open — Active':                  'text-primary bg-primary-light',
  'Pending Specialist':             'text-status-purple bg-purple-50',
  'Awaiting Supervisor Approval':   'text-status-medium bg-amber-50',
  'Escalated — Specialist Owns':    'text-status-critical bg-red-50',
  'Pending Customer Response':      'text-status-teal bg-teal-50',
};

const CHANNEL_ICON = {
  'Web Chat':    '💬',
  'Email':       '✉️',
  'Twitter DM':  '𝕏',
  'WhatsApp':    '📱',
};

export function SentimentBadge({ value }) {
  const dot = SENTIMENT_DOT[value] || 'bg-muted';
  const text = SENTIMENT_TEXT[value] || 'text-muted';
  return (
    <span className={`inline-flex items-center gap-1 text-2xs font-medium ${text}`}>
      <span className={`inline-block w-1.5 h-1.5 rounded-full ${dot}`} />
      {value}
    </span>
  );
}

export function PriorityBadge({ value }) {
  const dot = PRIORITY_DOT[value] || 'bg-muted';
  const text = PRIORITY_TEXT[value] || 'text-muted';
  return (
    <span className={`inline-flex items-center gap-1 text-2xs ${text}`}>
      <span className={`inline-block w-1.5 h-1.5 rounded-full ${dot}`} />
      {value}
    </span>
  );
}

export function SlaBadge({ status, elapsed }) {
  const cls = SLA_STYLE[status] || 'text-muted';
  return (
    <span className={`text-2xs ${cls}`}>
      {status} · {elapsed}
    </span>
  );
}

export function StateBadge({ state }) {
  const cls = STATE_STYLE[state] || 'text-muted bg-raised';
  return (
    <span className={`inline-block text-2xs font-semibold px-1.5 py-0.5 rounded ${cls}`}>
      {state}
    </span>
  );
}

export function ChannelBadge({ channel }) {
  return (
    <span className="inline-flex items-center gap-1 text-2xs text-muted">
      <span className="text-xs">{CHANNEL_ICON[channel] || '📨'}</span>
      {channel}
    </span>
  );
}
