import { StateBadge, SlaBadge } from '../shared/Badge';
import Avatar from '../shared/Avatar';

const USERS = {
  'AGT-014': { name: 'James Okafor', avatar: 'JO' },
  'AGT-009': { name: 'Priya Sharma', avatar: 'PS' },
  'AGT-022': { name: 'Tom Walsh', avatar: 'TW' },
  'AGT-011': { name: 'Lisa Park', avatar: 'LP' },
  'SUP-003': { name: 'Sandra Williams', avatar: 'SW' },
  'SPE-007': { name: 'David Ng', avatar: 'DN' },
  'SPE-002': { name: 'Karen Fox', avatar: 'KF' },
};

export default function OwnershipBar({ conversation }) {
  const agent = USERS[conversation.agentId];
  const specialist = conversation.specialistId ? USERS[conversation.specialistId] : null;
  const supervisor = conversation.supervisorId ? USERS[conversation.supervisorId] : null;

  return (
    <div className="bg-white border-b border-border px-5 py-2.5 flex items-center gap-4 flex-wrap">
      {/* State */}
      <StateBadge state={conversation.state} />

      {/* SLA */}
      <SlaBadge status={conversation.slaStatus} elapsed={conversation.slaElapsed} />

      <div className="flex-1" />

      {/* Participants */}
      <div className="flex items-center gap-3 text-xs text-muted">
        {agent && (
          <div className="flex items-center gap-1.5">
            <Avatar initials={agent.avatar} size="sm" />
            <span className="font-semibold text-navy">{agent.name}</span>
            <span className="text-muted">(Owner)</span>
          </div>
        )}
        {specialist && (
          <>
            <span className="text-border">·</span>
            <div className="flex items-center gap-1.5">
              <Avatar initials={specialist.avatar} size="sm" />
              <span className="font-semibold text-navy">{specialist.name}</span>
              <span className="text-muted">(Specialist)</span>
            </div>
          </>
        )}
        {supervisor && (
          <>
            <span className="text-border">·</span>
            <div className="flex items-center gap-1.5">
              <Avatar initials={supervisor.avatar} size="sm" />
              <span className="font-semibold text-navy">{supervisor.name}</span>
              <span className="text-muted">(Supervisor)</span>
            </div>
          </>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="btn-secondary text-xs px-3 py-1.5">Request Help</button>
        <button className="btn-secondary text-xs px-3 py-1.5">Escalate</button>
        <button className="btn-secondary text-xs px-3 py-1.5">Reassign</button>
      </div>
    </div>
  );
}
