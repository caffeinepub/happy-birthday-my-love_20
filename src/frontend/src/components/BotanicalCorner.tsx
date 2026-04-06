interface BotanicalCornerProps {
  position: "top-right" | "bottom-right" | "top-left" | "bottom-left";
  size?: number;
}

export function BotanicalCorner({ position, size = 80 }: BotanicalCornerProps) {
  const posStyle: React.CSSProperties = {
    position: "absolute",
    pointerEvents: "none",
    opacity: 0.5,
    ...(position === "top-right" && { top: 0, right: 0 }),
    ...(position === "bottom-right" && { bottom: 0, right: 0 }),
    ...(position === "top-left" && { top: 0, left: 0 }),
    ...(position === "bottom-left" && { bottom: 0, left: 0 }),
  };

  const rotate =
    position === "top-right"
      ? 0
      : position === "bottom-right"
        ? 90
        : position === "bottom-left"
          ? 180
          : 270;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ ...posStyle, transform: `rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      {/* Stem */}
      <path
        d="M70 10 Q55 30 40 55"
        stroke="#8B6914"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
      {/* Leaf 1 */}
      <path
        d="M70 10 Q62 22 52 20 Q60 14 70 10Z"
        fill="#8B6914"
        opacity="0.7"
      />
      {/* Leaf 2 */}
      <path
        d="M62 26 Q54 38 44 36 Q52 28 62 26Z"
        fill="#8B6914"
        opacity="0.6"
      />
      {/* Leaf 3 */}
      <path
        d="M52 42 Q44 52 36 52 Q42 44 52 42Z"
        fill="#8B6914"
        opacity="0.5"
      />
      {/* Small dots */}
      <circle cx="66" cy="16" r="1.5" fill="#8B6914" opacity="0.5" />
      <circle cx="57" cy="30" r="1.2" fill="#8B6914" opacity="0.4" />
      <circle cx="45" cy="48" r="1" fill="#8B6914" opacity="0.35" />
    </svg>
  );
}
