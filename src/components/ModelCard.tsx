import { Link } from "react-router-dom";
import type { Model3D } from "../types";
import { Viewer } from "./Viewer";

export function ModelCard({ model }: { model: Model3D }) {
  return (
    <Link
      to={`/model/${model.id}`}
      style={{
        display: "block",
        background: "var(--surface)",
        border: "1px solid var(--line)",
        borderRadius: 6,
        overflow: "hidden",
        transition: "border-color 120ms ease, transform 120ms ease",
      }}
      className="model-card"
    >
      <div style={{ height: 200 }}>
        <Viewer glbUrl={model.glbUrl} scale={model.scale} interactive={false} autoRotate />
      </div>
      <div style={{ padding: "14px 16px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 6,
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1rem",
              fontWeight: 600,
              margin: 0,
              color: "var(--text)",
            }}
          >
            {model.name}
          </h2>
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "0.65rem",
              color: "var(--accent)",
              border: "1px solid var(--accent-dim)",
              borderRadius: 3,
              padding: "2px 6px",
              letterSpacing: "0.05em",
            }}
          >
            GLB
          </span>
        </div>
        {model.description && (
          <p
            style={{
              margin: 0,
              fontSize: "0.8rem",
              color: "var(--text-muted)",
              lineHeight: 1.5,
            }}
          >
            {model.description}
          </p>
        )}
      </div>
    </Link>
  );
}
