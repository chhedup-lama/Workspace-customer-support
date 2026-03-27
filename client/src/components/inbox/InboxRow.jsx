import { SentimentBadge, PriorityBadge, SlaBadge, StateBadge, ChannelBadge } from '../shared/Badge';

export default function InboxRow({ conversation, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left px-4 py-3.5 border-b border-border transition-colors hover:bg-page ${
        isActive ? 'bg-accent-light border-l-4 border-l-accent' : 'border-l-4 border-l-transparent'
      }`}
    >
      {/* Top row: case ID + channel + priority */}
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-navy">{conversation.id}</span>
          <ChannelBadge channel={conversation.channel} />
        </div>
        <PriorityBadge value={conversation.priority} />
      </div>

      {/* Subject */}
      <p className="text-sm font-semibold text-navy truncate mb-1.5">{conversation.subject}</p>

      {/* State badge */}
      <div className="mb-1.5">
        <StateBadge state={conversation.state} />
      </div>

      {/* Bottom row: SLA + sentiment */}
      <div className="flex items-center justify-between">
        <SlaBadge status={conversation.slaStatus} elapsed={conversation.slaElapsed} />
        <SentimentBadge value={conversation.sentiment} />
      </div>
    </button>
  );
}
