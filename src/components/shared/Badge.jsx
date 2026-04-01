// ─── Shared: Badge ────────────────────────────────────────────────────────────

export default function Badge({ children, variant = 'primary', dot = false }) {
  return (
    <span className={`badge badge--${variant}`}>
      {dot && (
        <span style={{
          width: 6, height: 6, borderRadius: '50%',
          backgroundColor: 'currentColor', flexShrink: 0,
          display: 'inline-block',
        }} />
      )}
      {children}
    </span>
  );
}
