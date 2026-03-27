import { StateBadge, SlaBadge } from '../shared/Badge';
import Avatar from '../shared/Avatar';

const USERS = {
  'AGT-014': { name: 'James Okafor',    avatar: 'JO', role: 'Owner' },
  'AGT-009': { name: 'Priya Sharma',    avatar: 'PS', role: 'Owner' },
  'AGT-022': { name: 'Tom Walsh',       avatar: 'TW', role: 'Owner' },
  'AGT-011': { name: 'Lisa Park',       avatar: 'LP', role: 'Owner' },
  'SUP-003': { name: 'Sandra Williams', avatar: 'SW', role: 'Supervisor' },
  'SPE-007': { name: 'David Ng',        avatar: 'DN', role: 'Billing Specialist' },
  'SPE-002': { name: 'Karen Fox',       avatar: 'KF', role: 'Fraud Specialist' },
};

function Participant({ userId, label }) {
  const u = USERS[userId];
  if (!u) return null;
  return (
    <div className="flex items-center gap-1.5">
      <Avatar initials={u.avatar} size="sm" />
      <div>
        <span className="text-xs font-semibold text-ink">{u.name}</span>
        <span className="text-2xs text-muted ml-1">({label || u.role})</span>
      </div>
    </div>
  );
}

export default function OwnershipBar({ conversation }) {
  return (
    <div className="bg-raised border-b border-border px-4 py-2 flex items-center gap-4 flex-wrap">
      {/* State + SLA */}
      <StateBadge state={conversation.state} />
      <span className="text-divider">|</span>
      <SlaBadge status={conversation.slaStatus} elapsed={conversation.slaElapsed} />

      <div className="flex-1" />

      {/* Participants */}
      <div className="flex items-center gap-4">
        <Participant userId={conversation.agentId} label="Owner" />
        {conversation.specialistId && (
          <>
            <span className="text-border text-xs">·</span>
            <Participant userId={conversation.specialistId} />
          </>
        )}
        {conversation.supervisorId && (
          <>
            <span className="text-border text-xs">·</span>
            <Participant userId={conversation.supervisorId} />
          </>
        )}
      </div>

      <span className="text-divider">|</span>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        <button className="btn-secondary">Request Help</button>
        <button className="btn-secondary">Escalate</button>
        <button className="btn-secondary">Reassign</button>
        <button className="btn-primary">Close Case</button>
      </div>
    </div>
  );
}
