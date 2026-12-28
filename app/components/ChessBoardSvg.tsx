const PIECE_GLYPHS: Record<string, string> = {
  K: "♔",
  Q: "♕",
  R: "♖",
  B: "♗",
  N: "♘",
  P: "♙",
  k: "♚",
  q: "♛",
  r: "♜",
  b: "♝",
  n: "♞",
  p: "♟",
};

interface ChessBoardSvgProps {
  squares: (string | null)[][];
  playerColor?: "white" | "black";
}

export default function ChessBoardSvg({ squares, playerColor = "white" }: ChessBoardSvgProps) {
  const flipped = playerColor === "black";
  const size = 24;

  const rows = flipped ? [...squares].reverse() : squares;

  return (
    <svg
      viewBox={`0 0 ${size * 8} ${size * 8}`}
      className="w-full max-w-[144px] aspect-square rounded-[4px] img-outline shrink-0 block"
      role="img"
      aria-label={`Latest Lichess game board viewed from ${playerColor} side`}
    >
      {rows.map((row, rIdx) => {
        const cols = flipped ? [...row].reverse() : row;
        return cols.map((piece, cIdx) => {
          const isLight = (rIdx + cIdx) % 2 === 0;
          const x = cIdx * size;
          const y = rIdx * size;
          const isWhitePiece = piece ? piece === piece.toUpperCase() : false;
          const glyph = piece ? PIECE_GLYPHS[piece] ?? "" : "";

          return (
            <g key={`${rIdx}-${cIdx}`}>
              <rect
                x={x}
                y={y}
                width={size}
                height={size}
                fill={isLight ? "#ECEBE5" : "#AEB6C2"}
              />
              {glyph && (
                <text
                  x={x + size / 2}
                  y={y + size / 2 + 1}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontSize="18"
                  fill={isWhitePiece ? "#FFFFFF" : "#181B20"}
                  stroke={isWhitePiece ? "#181B20" : "none"}
                  strokeWidth={isWhitePiece ? "0.7" : "0"}
                >
                  {glyph}
                </text>
              )}
            </g>
          );
        });
      })}
    </svg>
  );
}
