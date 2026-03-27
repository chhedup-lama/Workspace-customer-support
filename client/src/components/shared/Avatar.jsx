const COLORS = [
  'bg-navy text-white',
  'bg-accent text-white',
  'bg-purple-600 text-white',
  'bg-teal-600 text-white',
  'bg-emerald-600 text-white',
  'bg-rose-600 text-white',
];

function colorFor(initials) {
  const idx = (initials.charCodeAt(0) + (initials.charCodeAt(1) || 0)) % COLORS.length;
  return COLORS[idx];
}

export default function Avatar({ initials, size = 'md', className = '' }) {
  const sizeClass = size === 'sm' ? 'w-7 h-7 text-xs' : size === 'lg' ? 'w-10 h-10 text-base' : 'w-8 h-8 text-sm';
  const color = colorFor(initials || 'XX');
  return (
    <div className={`${sizeClass} ${color} rounded-full flex items-center justify-center font-semibold shrink-0 ${className}`}>
      {initials}
    </div>
  );
}
