interface QrMatrixProps {
  value: string;
  size?: number;
}

// Deterministic visual verification matrix for digital event passes
export function QrMatrix({ value, size = 88 }: QrMatrixProps) {
  const gridSize = 11;
  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const cells: { x: number; y: number }[] = [];
  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const inTopLeft = x < 3 && y < 3;
      const inTopRight = x >= gridSize - 3 && y < 3;
      const inBottomLeft = x < 3 && y >= gridSize - 3;

      if (inTopLeft || inTopRight || inBottomLeft) {
        const lx = x >= gridSize - 3 ? x - (gridSize - 3) : x;
        const ly = y >= gridSize - 3 ? y - (gridSize - 3) : y;
        if (lx === 0 || lx === 2 || ly === 0 || ly === 2 || (lx === 1 && ly === 1)) {
          cells.push({ x, y });
        }
        continue;
      }

      const bitSeed = Math.imul(hash ^ (x * 31 + y * 97), 2654435761) >>> 0;
      if (bitSeed % 2 === 0) {
        cells.push({ x, y });
      }
    }
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${gridSize} ${gridSize}`}
      className="bg-white p-1.5 border border-slate-200 rounded-md shrink-0"
      role="img"
      aria-label={`Verification code matrix for ${value}`}
    >
      {cells.map((c) => (
        <rect
          key={`${c.x}-${c.y}`}
          x={c.x}
          y={c.y}
          width={0.92}
          height={0.92}
          rx={0.12}
          fill="#0F172A"
        />
      ))}
    </svg>
  );
}
