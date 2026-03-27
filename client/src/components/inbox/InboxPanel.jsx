import InboxRow from './InboxRow';

export default function InboxPanel({ conversations, activeId, onSelect, loading }) {
  const stateOrder = {
    'Escalated — Specialist Owns': 0,
    'Awaiting Supervisor Approval': 1,
    'Open — Active': 2,
    'Pending Specialist': 3,
    'Pending Customer Response': 4,
  };

  const sorted = [...conversations].sort((a, b) => {
    const pa = stateOrder[a.state] ?? 99;
    const pb = stateOrder[b.state] ?? 99;
    if (pa !== pb) return pa - pb;
    const slaOrder = { BREACHED: 0, 'AT RISK': 1, 'ON TRACK': 2 };
    return (slaOrder[a.slaStatus] ?? 3) - (slaOrder[b.slaStatus] ?? 3);
  });

  return (
    <aside className="w-80 shrink-0 bg-white border-r border-border flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border bg-white">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-bold text-navy">My Queue</h2>
          <span className="text-xs bg-navy text-white rounded-full px-2 py-0.5 font-semibold">
            {conversations.length}
          </span>
        </div>
        <input
          type="text"
          placeholder="Search conversations..."
          className="w-full text-sm border border-border rounded-lg px-3 py-1.5 bg-page text-navy placeholder:text-muted focus:outline-none focus:ring-1 focus:ring-accent"
        />
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto">
        {loading ? (
          <div className="flex flex-col gap-2 p-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="animate-pulse h-24 bg-page rounded-lg" />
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
