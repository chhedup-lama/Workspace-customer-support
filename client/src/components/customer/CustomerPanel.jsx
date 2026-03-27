import Avatar from '../shared/Avatar';

function Row({ label, value, warn }) {
  return (
    <div className="flex items-start justify-between py-1 border-b border-divider last:border-0">
      <span className="text-2xs text-muted font-medium w-28 shrink-0">{label}</span>
      <span className={`text-2xs font-semibold text-right leading-tight ${warn ? 'text-status-critical' : 'text-ink'}`}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function CustomerPanel({ customer }) {
  if (!customer) return (
    <div className="border border-border rounded bg-surface">
      <div className="px-3 py-2 bg-raised border-b border-border">
        <div className="h-2.5 bg-canvas rounded animate-pulse w-2/3" />
      </div>
      <div className="px-3 py-2 space-y-2">
        {[1,2,3,4].map(i => <div key={i} className="h-2 bg-canvas rounded animate-pulse" />)}
      </div>
    </div>
  );

  const initials = customer.fullName.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <div className="border border-border rounded bg-surface overflow-hidden">
      {/* Header */}
      <div className="px-3 py-2 bg-raised border-b border-border flex items-center justify-between">
        <span className="text-xs font-bold text-ink">Contact</span>
        {customer.retentionFlag && (
          <span className="text-2xs font-semibold text-status-critical flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-status-critical inline-block" />
            Retention Risk
          </span>
        )}
      </div>

      {/* Identity */}
      <div className="px-3 py-2.5 border-b border-divider flex items-center gap-2.5">
        <Avatar initials={initials} size="md" />
        <div className="min-w-0">
          <p className="text-xs font-bold text-ink truncate">{customer.fullName}</p>
          <p className="text-2xs text-muted truncate">{customer.email}</p>
          <p className="text-2xs text-muted">{customer.phone}</p>
        </div>
      </div>

      {/* Account details */}
      <div className="px-3 py-1">
        <Row label="Account" value={customer.accountType} />
        <Row label="Customer since" value={new Date(customer.customerSince).toLocaleDateString('en-GB', { year: 'numeric', month: 'short' })} />
        <Row label="Monthly value" value={`£${customer.monthlyValue}`} />
        <Row label="Lifetime value" value={`£${customer.lifetimeValue.toLocaleString()}`} />
        <Row label="NPS score" value={`${customer.npsScore}/10`} warn={customer.npsScore < 6} />
        <Row label="Sentiment" value={customer.sentimentTrend} warn={['Very Negative', 'Declining'].includes(customer.sentimentTrend)} />
        <Row label="Prior cases" value={`${customer.priorCases12Months} in 12 months`} />
      </div>

      {/* Prior case themes */}
      {customer.priorCaseThemes.length > 0 && (
        <div className="px-3 py-2 border-t border-divider">
          <p className="section-label mb-1.5">Prior Case Themes</p>
          <div className="space-y-1">
            {customer.priorCaseThemes.map((theme, i) => (
              <div key={i} className="flex items-start gap-1.5 text-2xs text-subtle">
                <span className="text-muted mt-0.5">·</span>
                {theme}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Notes */}
      {customer.notes && (
        <div className="px-3 py-2 border-t border-divider bg-raised">
          <p className="section-label mb-1">Notes</p>
          <p className="text-2xs text-subtle leading-relaxed">{customer.notes}</p>
        </div>
      )}
    </div>
  );
}
