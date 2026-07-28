import { Html, useProgress } from "@react-three/drei";

export function Loader() {
  const { progress } = useProgress();
  return (
    <Html center>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--accent-2)",
          letterSpacing: "0.05em",
          whiteSpace: "nowrap",
        }}
      >
        ŁADOWANIE — {Math.round(progress)}%
      </div>
    </Html>
  );
}
