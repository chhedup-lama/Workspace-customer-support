import { SentimentBadge, PriorityBadge, SlaBadge, StateBadge, ChannelBadge } from '../shared/Badge';

export default function InboxRow({ conversation, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-3 py-2.5 border-b border-divider transition-colors hover:bg-raised ${
        isActive
          ? 'bg-primary-light border-l-2 border-l-primary'
          : 'border-l-2 border-l-transparent'
      }`}
    >
      {/* Row 1: case ID + channel */}
      <div className="flex items-center justify-between mb-1">
        <span className="text-2xs font-bold text-primary">{conversation.id}</span>
        <ChannelBadge channel={conversation.channel} />
      </div>

      {/* Row 2: subject */}
      <p className="text-xs font-semibold text-ink truncate mb-1.5 leading-snug">
        {conversation.subject}
      </p>

      {/* Row 3: state */}
      <div className="mb-1.5">
        <StateBadge state={conversation.state} />
      </div>

      {/* Row 4: SLA + priority + sentiment */}
      <div className="flex items-center justify-between gap-2">
        <SlaBadge status={conversation.slaStatus} elapsed={conversation.slaElapsed} />
        <div className="flex items-center gap-2">
          <PriorityBadge value={conversation.priority} />
          <SentimentBadge value={conversation.sentiment} />
        </div>
      </div>
    </button>
  );
}
