import { cn } from "../../lib/utils";

type SpacerSize = "xs" | "sm" | "md" | "lg" | "xl";

const SIZE_MAP: Record<SpacerSize, string> = {
  xs: "4vh",
  sm: "8vh",
  md: "12vh",
  lg: "15vh",
  xl: "20vh",
};

interface SpacerProps {
  className?: string;
  height?: string; // accepts tailwind arbitrary value (e.g. '15vh')
  size?: SpacerSize;
}

export function Spacer({ className, height, size = "lg" }: SpacerProps) {
  // Inline heights make it easier to express responsive spacing with vh units
  const resolvedHeight = height ?? SIZE_MAP[size];

  return (
    <div
      aria-hidden
      className={cn("w-full", className)}
      style={{ height: resolvedHeight }}
    />
  );
}

export default Spacer;
