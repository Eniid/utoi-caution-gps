type RowProps = {
  k: string;
  v: string;
  big?: boolean;
  accent?: boolean;
};

export function Row({ k, v, big = false, accent = false }: RowProps) {
  const valueStyle: React.CSSProperties = {
    fontFamily: big
      ? 'var(--font-archivo-black), Archivo Black, sans-serif'
      : 'var(--font-archivo), Archivo, sans-serif',
    fontWeight: big ? 900 : 700,
    fontSize: big ? 22 : 14,
    color: 'var(--ink)',
    letterSpacing: big ? '-0.02em' : 0,
    background: big && accent ? 'var(--acc)' : 'transparent',
    padding: big && accent ? '4px 12px' : 0,
    borderRadius: big && accent ? 999 : 0,
  };
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 12 }}>
      <span className="t-small" style={{ color: 'var(--ink-mute)' }}>
        {k}
      </span>
      <span style={valueStyle}>{v}</span>
    </div>
  );
}
