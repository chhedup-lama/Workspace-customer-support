import Avatar from '../shared/Avatar';

const TYPE_STYLES = {
  customer:   { bubble: 'bg-page border border-border', nameColor: 'text-navy', align: 'items-start' },
  agent:      { bubble: 'bg-navy text-white', nameColor: 'text-white opacity-70', align: 'items-end' },
  specialist: { bubble: 'bg-purple-50 border border-purple-200', nameColor: 'text-purple-700', align: 'items-start' },
};

const AVATARS = {
  customer: (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2),
  agent: (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2),
  specialist: (name) => name.split(' ').map(n => n[0]).join('').slice(0, 2),
};

function formatTime(ts) {
  return new Date(ts).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function formatDate(ts) {
  return new Date(ts).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });
}

export default function MessageThread({ transcript = [], channel }) {
  if (!transcript.length) return null;

  let lastDate = null;

  return (
    <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
      {transcript.map((msg, idx) => {
        const style = TYPE_STYLES[msg.senderType] || TYPE_STYLES.customer;
        const initials = AVATARS[msg.senderType]?.(msg.senderName) || '??';
        const msgDate = formatDate(msg.timestamp);
        const showDate = msgDate !== lastDate;
        lastDate = msgDate;

        return (
          <div key={idx}>
            {showDate && (
              <div className="flex items-center gap-3 my-2">
                <div className="flex-1 h-px bg-border" />
                <span className="text-xs text-muted font-semibold">{msgDate}</span>
                <div className="flex-1 h-px bg-border" />
              </div>
            )}
            <div className={`flex flex-col ${style.align} gap-1`}>
              <div className={`flex items-end gap-2 ${msg.senderType === 'agent' ? 'flex-row-reverse' : 'flex-row'}`}>
                <Avatar initials={initials} size="sm" />
                <div className="max-w-[70%]">
                  <div className={`flex items-center gap-2 mb-1 ${msg.senderType === 'agent' ? 'flex-row-reverse' : ''}`}>
                    <span className="text-xs font-semibold text-navy">{msg.senderName}</span>
                    <span className="text-xs text-muted">{formatTime(msg.timestamp)}</span>
                    {msg.senderType === 'specialist' && (
                      <span className="text-xs bg-purple-100 text-purple-700 px-1.5 py-0.5 rounded font-semibold">Specialist</span>
                    )}
                  </div>
                  <div className={`rounded-xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${style.bubble}`}>
                    {msg.message}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
