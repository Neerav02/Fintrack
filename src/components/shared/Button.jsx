// ─── Shared: Button ───────────────────────────────────────────────────────────

export default function Button({
  children,
  variant = 'primary',
  size,
  icon,
  disabled,
  onClick,
  type = 'button',
  className = '',
  ...props
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    size   ? `btn--${size}` : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {icon && icon}
      {children}
    </button>
  );
}
