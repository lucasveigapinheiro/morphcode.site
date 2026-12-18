/**
 * Bit: mascote do curso em pixel art. Corpo no laranja do Claude, visor de terminal escuro e antena
 * no azul da Morph. Desenho próprio da Morph Code (não é o mascote oficial do Claude Code).
 * Legenda da grade: L laranja, E laranja escuro (sombra), V visor, O olho, A azul, P perna.
 */
const GRADE = [
  "......AA........",
  ".......A........",
  "..LLLLLLLLLLLL..",
  ".LLLLLLLLLLLLLL.",
  ".LLVVVVVVVVVVLL.",
  ".LLVOOVVVVOOVLL.",
  ".LLVOOVVVVOOVLL.",
  ".LLVVVVVVVVVVLL.",
  ".LLLLLLLLLLLLLL.",
  ".LLLLLLLLLLLLLL.",
  ".EEEEEEEEEEEEEE.",
  "...PP......PP...",
  "...PP......PP...",
  "..PPP......PPP..",
];

const COR: Record<string, string> = { L: "#d97757", E: "#b85f42", V: "#050d26", O: "#7fa3ff", A: "#0047f7", P: "#050d26" };

export default function Mascote({ className = "", titulo, piscando = false }: { className?: string; titulo?: string; piscando?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 14"
      className={className}
      shapeRendering="crispEdges"
      role={titulo ? "img" : undefined}
      aria-label={titulo}
      aria-hidden={titulo ? undefined : true}
    >
      {GRADE.flatMap((linha, y) =>
        [...linha].map((c, x) =>
          c === "." ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={COR[c]} className={c === "O" && piscando ? "olho" : undefined} />,
        ),
      )}
    </svg>
  );
}
