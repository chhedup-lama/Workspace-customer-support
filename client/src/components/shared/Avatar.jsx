// Muted, professional avatar colours — no bright hues
const COLORS = [
  'bg-topbar text-white',
  'bg-primary-dark text-white',
  'bg-status-purple text-white',
  'bg-status-teal text-white',
  'bg-status-info text-white',
  'bg-subtle text-white',
];

function colorFor(initials) {
  const idx = (initials.charCodeAt(0) + (initials.charCodeAt(1) || 0)) % COLORS.length;
  return COLORS[idx];
}

export default function Avatar({ initials, size = 'md', className = '' }) {
  const sizeClass =
    size === 'sm' ? 'w-6 h-6 text-2xs' :
    size === 'lg' ? 'w-9 h-9 text-sm' :
                   'w-7 h-7 text-xs';
  const color = colorFor(initials || 'XX');
  return (
    <div className={`${sizeClass} ${color} rounded-full flex items-center justify-center font-semibold shrink-0 ${className}`}>
      {initials}
    </div>
  );
}
