import Avatar from '../shared/Avatar';

function Field({ label, value, highlight }) {
  return (
    <div>
      <p className="text-xs text-muted font-semibold mb-0.5">{label}</p>
      <p className={`text-sm font-semibold ${highlight ? 'text-accent' : 'text-navy'}`}>{value || '—'}</p>
    </div>
  );
}

export default function CustomerPanel({ customer }) {
  if (!customer) return (
    <div className="panel animate-pulse h-48" />
  );

  const initials = customer.fullName.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <div className="panel mb-3">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <Avatar initials={initials} size="lg" />
        <div>
          <p className="text-sm font-bold text-navy">{customer.fullName}</p>
          <p className="text-xs text-muted">{customer.email}</p>
          <p className="text-xs text-muted">{customer.phone}</p>
        </div>
      </div>

      {/* Retention flag */}
      {customer.retentionFlag && (
        <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2 mb-3">
          <svg className="w-4 h-4 text-red-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
          <span className="text-xs font-semibold text-red-700">Retention Risk — Handle with care</span>
        </div>
      )}

      {/* Key fields */}
      <div className="grid grid-cols-2 gap-3 mb-3">
        <Field label="Account Type" value={customer.accountType} />
        <Field label="Customer Since" value={new Date(customer.customerSince).toLocaleDateString('en-GB', { year: 'numeric', month: 'short' })} />
        <Field label="Monthly Value" value={`£${customer.monthlyValue}`} />
        <Field label="Lifetime Value" value={`£${customer.lifetimeValue.toLocaleString()}`} />
        <Field label="NPS Score" value={`${customer.npsScore}/10`} highlight={customer.npsScore < 7} />
        <Field label="Sentiment" value={customer.sentimentTrend} highlight={customer.sentimentTrend === 'Very Negative' || customer.sentimentTrend === 'Declining'} />
      </div>

      {/* Prior cases */}
      <div className="border-t border-border pt-3">
        <p className="text-xs font-semibold text-muted mb-2">Prior Cases (12 months)</p>
        {customer.priorCaseThemes.length === 0 ? (
          <p className="text-xs text-muted">No prior cases</p>
        ) : (
          <ul className="space-y-1">
            {customer.priorCaseThemes.map((theme, i) => (
              <li key={i} className="text-xs text-navy bg-white border border-border rounded px-2 py-1">{theme}</li>
            ))}
          </ul>
        )}
      </div>

      {/* Notes */}
      {customer.notes && (
        <div className="border-t border-border pt-3 mt-3">
          <p className="text-xs font-semibold text-muted mb-1">Agent Notes</p>
          <p className="text-xs text-navy leading-relaxed">{customer.notes}</p>
        </div>
      )}
    </div>
  );
}
