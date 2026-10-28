// A cylindrical diamond mesh: rear cords stay lighter than the front weave.
export default function BasketballNet({ basket, frontOnly = false }: { basket: number; frontOnly?: boolean }) {
  const count = 12;
  const rows = Array.from({ length: 7 }, (_, row) =>
    Array.from({ length: count }, (_, column) => {
      const angle = (column + (row % 2) * .5) / count * Math.PI * 2;
      const radius = 46 - 22 * Math.sin(row / 6 * Math.PI / 2);
      return { x: 155 + Math.cos(angle) * radius, y: 212 + row * 10 + Math.sin(angle) * (13 - row), front: Math.sin(angle) >= 0 };
    }),
  );
  const cords = rows.slice(0, -1).flatMap((ring, row) => ring.flatMap((point, column) => {
    const neighbors = row % 2 === 0 ? [column, (column + count - 1) % count] : [column, (column + 1) % count];
    return neighbors.map(next => ({ a: point, b: rows[row + 1][next] }));
  }));
  return <g key={basket} data-basketball-net className={basket > 0 ? "basketball-net-swish" : undefined} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
    {(frontOnly ? [true] : [false, true]).map(front => <g key={String(front)} opacity={front ? .55 : .2} strokeWidth={front ? 1.2 : .9}>
      {cords.filter(cord => cord.a.front === front).map(({ a, b }, i) => <path key={i} d={`M${a.x} ${a.y}L${b.x} ${b.y}`} />)}
    </g>)}
    {rows.slice(1, -1).flatMap((ring, row) => ring.filter(point => !frontOnly || point.front).map((point, column) => <circle key={`${row}-${column}`} cx={point.x} cy={point.y} r=".9" fill="currentColor" stroke="none" opacity={point.front ? .5 : .18} />))}
    {frontOnly ? <path d="M131 272A24 7 0 0 0 179 272" strokeWidth="1.5" opacity=".45" /> : <ellipse cx="155" cy="272" rx="24" ry="7" strokeWidth="1.5" opacity=".45" />}
    {rows[0].filter(point => !frontOnly || point.front).map((point, i) => <path key={i} d={`M${point.x - 1.5} ${point.y - 3}q-2 5 1.5 5q3.5 0 1.5-5`} strokeWidth="1.1" opacity={point.front ? .6 : .25} />)}
  </g>;
}
