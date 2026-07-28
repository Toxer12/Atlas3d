import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { GlbModel } from "./GlbModel";
import { Loader } from "./Loader";

interface ViewerProps {
  glbUrl: string;
  scale?: number;
  interactive?: boolean;
  autoRotate?: boolean;
  className?: string;
}

/**
 * Ramka narożnikowa w stylu rig-u fotogrametrycznego - sygnaturowy
 * element wizualny widoku modelu, nie tylko dekoracja: sygnalizuje,
 * że kadr jest "aktywnym" polem pomiaru/inspekcji.
 */
function CornerBrackets() {
  const size = 22;
  const style: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    borderColor: "var(--accent)",
    pointerEvents: "none",
  };
  return (
    <>
      <div style={{ ...style, top: 12, left: 12, borderTop: "2px solid", borderLeft: "2px solid" }} />
      <div style={{ ...style, top: 12, right: 12, borderTop: "2px solid", borderRight: "2px solid" }} />
      <div style={{ ...style, bottom: 12, left: 12, borderBottom: "2px solid", borderLeft: "2px solid" }} />
      <div style={{ ...style, bottom: 12, right: 12, borderBottom: "2px solid", borderRight: "2px solid" }} />
    </>
  );
}

export function Viewer({
  glbUrl,
  scale = 1,
  interactive = true,
  autoRotate = false,
  className,
}: ViewerProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background:
          "radial-gradient(circle at 50% 40%, #22262f 0%, #14161b 75%)",
        borderRadius: 4,
        overflow: "hidden",
      }}
    >
      <Canvas
        shadows
        camera={{ position: [3, 2, 5], fov: 45 }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.5} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.4}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <directionalLight position={[-5, 3, -5]} intensity={0.3} color="#6fd3c7" />
        <Suspense fallback={<Loader />}>
          <GlbModel url={glbUrl} scale={scale} />
          <Environment preset="city" />
        </Suspense>
        {interactive && (
          <OrbitControls
            enablePan={false}
            autoRotate={autoRotate}
            autoRotateSpeed={1.6}
            minDistance={1}
            maxDistance={20}
          />
        )}
      </Canvas>
      <CornerBrackets />
    </div>
  );
}
