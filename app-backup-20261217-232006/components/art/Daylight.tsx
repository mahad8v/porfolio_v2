const serif = { fontFamily: 'var(--serif)' };

export default function Daylight() {
  return (
    <svg viewBox="0 0 282 233" className="w-full" role="img" aria-label="Daylight welcome and preference screens">
      <rect width="282" height="233" fill="#e8ca8b" />
      <rect x="130" y="52" width="108" height="130" rx="7" fill="#fdf5df" />
      <rect x="46" y="45" width="109" height="141" rx="7" fill="#fefae9" />
      <g fill="#423a26" style={serif}>
        <text x="54" y="62" fontSize="12">Daylight</text><text x="54" y="115" fontSize="17">Make room</text><text x="54" y="133" fontSize="17">for better days.</text>
        <text x="160" y="68" fontSize="12">Daylight</text><text x="160" y="97" fontSize="11">What matters</text><text x="160" y="110" fontSize="11">most to you?</text>
      </g>
      <circle cx="127" cy="88" r="10" fill="#d5953d" />
      <rect x="54" y="162" width="93" height="15" rx="2" fill="#423a26" />
      {[118, 134, 150].map((y) => <rect key={y} x="158" y={y} width="72" height="12" rx="2" fill="#f3dc9e" />)}
    </svg>
  );
}
