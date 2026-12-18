const serif = { fontFamily: 'var(--serif)' };

export default function Fieldnotes() {
  return (
    <svg viewBox="0 0 282 233" className="w-full" role="img" aria-label="Fieldnotes design library">
      <rect width="282" height="233" fill="#becbb0" />
      <rect x="14" y="50" width="254" height="134" rx="3" fill="#f8f8f2" />
      <rect x="14" y="50" width="61" height="134" fill="#354532" />
      <g fontSize="5" fill="#fff"><text x="22" y="63">■ Fieldnotes</text><text x="22" y="95">Overview</text><text x="22" y="109">Foundations</text><text x="22" y="123">Components</text></g>
      <text x="85" y="91" fontSize="16" fill="#252c23" style={serif}>Foundations</text>
      {['#354532', '#97ae85', '#c5d3ae', '#e4ecda'].map((c, i) => <rect key={c} x={88 + i * 44} y="120" width="33" height="21" fill={c} />)}
    </svg>
  );
}
