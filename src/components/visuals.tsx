// Small hand-drawn diagrams for projects that have no screenshot.

export function HashRing() {
  const nodes = 6;
  const r = 120;
  const keys = [18, 77, 131, 205, 262, 318];
  const pt = (deg: number, rad = r) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [160 + rad * Math.cos(a), 160 + rad * Math.sin(a)];
  };
  return (
    <svg viewBox="0 0 320 320" role="img" aria-labelledby="ring-t" className="diagram">
      <title id="ring-t">
        A consistent hash ring: six storage nodes on a circle, with cache entries mapped to the next node clockwise and copied to the one after it.
      </title>
      <circle cx="160" cy="160" r={r} fill="none" stroke="currentColor" strokeWidth="1.5" />
      {keys.map((k, i) => {
        const [x, y] = pt(k, r - 34);
        const owner = Math.ceil((k / 360) * nodes) % nodes;
        const [nx, ny] = pt(owner * 60, r);
        return (
          <g key={i}>
            <line x1={x} y1={y} x2={nx} y2={ny} stroke="currentColor" strokeWidth="2" />
            <rect x={x - 6} y={y - 6} width="12" height="12" fill="currentColor" />
          </g>
        );
      })}
      {Array.from({ length: nodes }, (_, i) => {
        const [x, y] = pt(i * 60);
        return (
          <g key={i}>
            <circle cx={x} cy={y} r="15" fill="currentColor" />
            <text x={x} y={y + 4.5} textAnchor="middle" fontSize="13" fontWeight="600" style={{ fill: "var(--tile)" }}>
              {String.fromCharCode(65 + i)}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function RaftLogs() {
  const rows = [
    { name: "Leader", n: 9, committed: 7 },
    { name: "Follower", n: 8, committed: 7 },
    { name: "Follower", n: 7, committed: 7 },
    { name: "Follower", n: 4, committed: 4 },
    { name: "Follower", n: 9, committed: 7 },
  ];
  const w = 26;
  return (
    <svg viewBox="0 0 340 220" role="img" aria-labelledby="raft-t" className="diagram">
      <title id="raft-t">
        Five Raft servers. The leader&apos;s log has nine entries; seven are committed because a majority of servers have them. One follower is behind and catching up.
      </title>
      {rows.map((row, r) => (
        <g key={r} transform={`translate(0 ${12 + r * 42})`}>
          <text x="0" y="19" fontSize="13" fill="currentColor" fontWeight={r === 0 ? 700 : 400}>
            {row.name}
          </text>
          {Array.from({ length: 9 }, (_, i) => {
            const has = i < row.n;
            const fill = !has ? "none" : i < row.committed ? "currentColor" : "color-mix(in srgb, currentColor 40%, transparent)";
            return (
              <rect
                key={i}
                x={92 + i * (w + 2)}
                y="2"
                width={w}
                height={w}
                fill={fill}
                stroke={has ? "none" : "currentColor"}
                strokeDasharray={has ? undefined : "3 3"}
                strokeWidth="1"
              />
            );
          })}
        </g>
      ))}
    </svg>
  );
}

export function MapPins() {
  const pins = [
    [70, 90], [190, 60], [250, 150], [120, 190], [300, 80],
  ];
  return (
    <svg viewBox="0 0 360 260" role="img" aria-labelledby="pins-t" className="diagram">
      <title id="pins-t">A simple street grid with five café pins, one of them highlighted.</title>
      {[40, 100, 160, 220].map((y) => <line key={y} x1="0" x2="360" y1={y} y2={y} stroke="currentColor" strokeOpacity=".25" />)}
      {[60, 140, 220, 300].map((x) => <line key={x} y1="0" y2="260" x1={x} x2={x} stroke="currentColor" strokeOpacity=".25" />)}
      {pins.map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d="M0 0 C-12 -14 -12 -30 0 -30 C12 -30 12 -14 0 0Z" fill="currentColor" fillOpacity={i === 2 ? 1 : 0.55} />
          <circle cy="-20" r="4" style={{ fill: "var(--tile)" }} />
        </g>
      ))}
    </svg>
  );
}
