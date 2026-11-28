// Original illustration. Ashol food photo thakle eita <img> diye replace korte paren.
function Skewer({ y, delay }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x="20" y="22" width="440" height="6" rx="3" fill="#d9dee0" />
      <circle cx="470" cy="25" r="13" fill="none" stroke="#d9dee0" strokeWidth="6" />
      {[70, 160, 250, 340].map((x) => (
        <g key={x}>
          <rect x={x} y="2" width="78" height="46" rx="23" fill="#8a3b17" />
          <path
            d={`M${x + 20} 9l-9 31M${x + 42} 7l-11 37M${x + 63} 11l-9 30`}
            stroke="#3d1708"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path d={`M${x + 18} 11h36`} stroke="#e08a3c" strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path
        className="smoke"
        style={{ animationDelay: delay }}
        d="M245 -6c-18-16 16-24 0-44"
        fill="none"
        stroke="#fff"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </g>
  );
}

export default function KababArt() {
  return (
    <svg className="kabab-art" viewBox="0 0 500 360" role="img" aria-label="Sheek kebabs over a charcoal grill">
      <Skewer y={70} delay="0s" />
      <Skewer y={150} delay="1.1s" />
      <Skewer y={230} delay="2.2s" />
      <rect x="40" y="302" width="410" height="42" rx="8" fill="#14241d" />
      {Array.from({ length: 11 }, (_, i) => (
        <circle key={i} cx={68 + i * 35.5} cy={i % 2 ? 318 : 325} r="12" fill={i % 3 ? '#e8541e' : '#f6bd16'} />
      ))}
    </svg>
  );
}
