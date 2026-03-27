const SENTIMENT_COLORS = {
  'Very Negative': 'bg-red-100 text-red-700',
  'Negative':      'bg-orange-100 text-orange-700',
  'Neutral':       'bg-gray-100 text-gray-600',
  'Anxious':       'bg-yellow-100 text-yellow-700',
  'Positive':      'bg-green-100 text-green-700',
};

const PRIORITY_COLORS = {
  Critical: 'bg-red-600 text-white',
  High:     'bg-orange-500 text-white',
  Medium:   'bg-yellow-400 text-navy',
  Low:      'bg-gray-200 text-gray-600',
};

const SLA_COLORS = {
  'BREACHED':   'bg-red-100 text-red-700 border border-red-200',
  'AT RISK':    'bg-orange-100 text-orange-700 border border-orange-200',
  'ON TRACK':   'bg-green-100 text-green-700 border border-green-200',
};

const STATE_COLORS = {
  'Open — Active':                  'bg-blue-100 text-blue-700',
  'Pending Specialist':             'bg-purple-100 text-purple-700',
  'Awaiting Supervisor Approval':   'bg-amber-100 text-amber-700',
  'Escalated — Specialist Owns':    'bg-red-100 text-red-700',
  'Pending Customer Response':      'bg-teal-100 text-teal-700',
};

export function SentimentBadge({ value }) {
  const cls = SENTIMENT_COLORS[value] || 'bg-gray-100 text-gray-600';
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>{value}</span>;
}

export function PriorityBadge({ value }) {
  const cls = PRIORITY_COLORS[value] || 'bg-gray-200 text-gray-600';
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>{value}</span>;
}

export function SlaBadge({ status, elapsed }) {
  const cls = SLA_COLORS[status] || 'bg-gray-100 text-gray-600';
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>
      {status} · {elapsed}
    </span>
  );
}

export function StateBadge({ state }) {
  const cls = STATE_COLORS[state] || 'bg-gray-100 text-gray-600';
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${cls}`}>{state}</span>;
}

export function ChannelBadge({ channel }) {
  const icons = {
    'Web Chat': '💬',
    'Email': '✉️',
    'Twitter DM': '🐦',
    'WhatsApp': '📱',
  };
  return (
    <span className="text-xs text-muted flex items-center gap-1">
      <span>{icons[channel] || '📨'}</span>
      <span>{channel}</span>
    </span>
  );
}
