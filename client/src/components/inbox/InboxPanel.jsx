import InboxRow from './InboxRow';

const STATE_ORDER = {
  'Escalated — Specialist Owns':    0,
  'Awaiting Supervisor Approval':   1,
  'Open — Active':                  2,
  'Pending Specialist':             3,
  'Pending Customer Response':      4,
};

const SLA_ORDER = { BREACHED: 0, 'AT RISK': 1, 'ON TRACK': 2 };

export default function InboxPanel({ conversations, activeId, onSelect, loading }) {
  const sorted = [...conversations].sort((a, b) => {
    const pa = STATE_ORDER[a.state] ?? 99;
    const pb = STATE_ORDER[b.state] ?? 99;
    if (pa !== pb) return pa - pb;
    return (SLA_ORDER[a.slaStatus] ?? 3) - (SLA_ORDER[b.slaStatus] ?? 3);
  });

  const breached = conversations.filter(c => c.slaStatus === 'BREACHED').length;
  const atRisk   = conversations.filter(c => c.slaStatus === 'AT RISK').length;

  return (
    <aside className="w-72 shrink-0 bg-surface border-r border-border flex flex-col h-full overflow-hidden">
      {/* Panel header */}
      <div className="px-3 py-2 border-b border-border bg-raised">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-ink">My Queue</span>
          <span className="text-2xs bg-topbar text-white rounded px-1.5 py-0.5 font-semibold">
            {conversations.length} cases
          </span>
        </div>

        {/* SLA summary strip */}
        {(breached > 0 || atRisk > 0) && (
          <div className="flex items-center gap-3 mb-2">
            {breached > 0 && (
              <span className="text-2xs text-status-critical font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-status-critical inline-block" />
                {breached} Breached
              </span>
            )}
            {atRisk > 0 && (
              <span className="text-2xs text-status-high font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-status-high inline-block" />
                {atRisk} At Risk
              </span>
            )}
          </div>
        )}

        <input
          type="text"
          placeholder="Search cases..."
          className="input w-full"
        />
      </div>

      {/* Case list */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col gap-0">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="animate-pulse border-b border-divider px-3 py-3">
                <div className="h-2.5 bg-canvas rounded w-1/3 mb-2" />
                <div className="h-3 bg-canvas rounded w-4/5 mb-2" />
                <div className="h-2 bg-canvas rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : sorted.map(conv => (
          <InboxRow
            key={conv.id}
            conversation={conv}
            isActive={conv.id === activeId}
            onClick={() => onSelect(conv.id)}
          />
        ))}
      </div>
    </aside>
  );
}
