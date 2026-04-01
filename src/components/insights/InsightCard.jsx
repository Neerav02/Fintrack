// ─── Insight Card Component ────────────────────────────────────────────────────

export default function InsightCard({
  icon,
  iconBg,
  title,
  value,
  detail,
  detailVariant = 'default',
  progress,
  index = 0,
}) {
  return (
    <div
      className="insight-card anim-fade-in-up"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="insight-card__header">
        <div
          className="insight-card__icon"
          style={{ background: iconBg || 'var(--bg-elevated)' }}
        >
          {icon}
        </div>
        <p className="insight-card__title">{title}</p>
      </div>

      <p className="insight-card__value">{value}</p>

      {detail && (
        <p
          className="insight-card__detail"
          style={{
            color: detailVariant === 'success' ? 'var(--color-success)'
                 : detailVariant === 'danger'  ? 'var(--color-danger)'
                 : detailVariant === 'warning' ? 'var(--color-warning)'
                 : 'var(--text-muted)',
          }}
        >
          {detail}
        </p>
      )}

      {progress !== undefined && (
        <div className="progress-bar">
          <div
            className="progress-bar__fill"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
      )}
    </div>
  );
}
