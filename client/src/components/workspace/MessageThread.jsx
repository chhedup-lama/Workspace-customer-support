import Avatar from '../shared/Avatar';

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').slice(0, 2);
}

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-GB', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
}

const BUBBLE = {
  customer:   'bg-canvas border border-border text-ink',
  agent:      'bg-topbar text-white',
  specialist: 'bg-purple-50 border border-purple-100 text-ink',
};

export default function MessageThread({ transcript = [] }) {
  if (!transcript.length) return null;

  let lastDate = null;

  return (
    <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3 bg-surface">
      {transcript.map((msg, idx) => {
        const isAgent   = msg.senderType === 'agent';
        const isCust    = msg.senderType === 'customer';
        const msgDate   = formatDate(msg.timestamp);
        const showDate  = msgDate !== lastDate;
        lastDate = msgDate;
        const initials  = getInitials(msg.senderName);
        const bubble    = BUBBLE[msg.senderType] || BUBBLE.customer;

        return (
          <div key={idx}>
            {showDate && (
              <div className="flex items-center gap-2 my-3">
                <div className="flex-1 h-px bg-divider" />
                <span className="text-2xs text-muted font-medium px-1">{msgDate}</span>
                <div className="flex-1 h-px bg-divider" />
              </div>
            )}

            <div className={`flex items-end gap-2 ${isAgent ? 'flex-row-reverse' : 'flex-row'}`}>
              <Avatar initials={initials} size="sm" />

              <div className={`max-w-[72%] ${isAgent ? 'items-end' : 'items-start'} flex flex-col gap-0.5`}>
                {/* Sender + time */}
                <div className={`flex items-center gap-2 ${isAgent ? 'flex-row-reverse' : 'flex-row'}`}>
                  <span className="text-2xs font-semibold text-subtle">{msg.senderName}</span>
                  {msg.senderType === 'specialist' && (
                    <span className="text-2xs bg-purple-100 text-purple-700 px-1 py-0.5 rounded font-semibold">
                      Specialist
                    </span>
                  )}
                  <span className="text-2xs text-muted">{formatTime(msg.timestamp)}</span>
                </div>

                {/* Bubble */}
                <div className={`rounded px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${bubble}`}>
                  {msg.message}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
