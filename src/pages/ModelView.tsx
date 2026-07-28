import { Link, useParams } from "react-router-dom";
import { models } from "../data/models";
import { Viewer } from "../components/Viewer";

export function ModelView() {
  const { id } = useParams<{ id: string }>();
  const model = models.find((m) => m.id === id);

  if (!model) {
    return (
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
        <p style={{ color: "var(--danger)", fontFamily: "var(--font-mono)" }}>
          Nie znaleziono modelu o id "{id}".
        </p>
        <Link to="/" style={{ color: "var(--accent-2)" }}>
          ← wróć do listy
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: 1120,
        margin: "0 auto",
        padding: "32px 24px 80px",
        display: "grid",
        gap: 20,
      }}
    >
      <Link
        to="/"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
          letterSpacing: "0.05em",
        }}
      >
        ← WSZYSTKIE MODELE
      </Link>

      <div style={{ height: "62vh", minHeight: 420 }}>
        <Viewer glbUrl={model.glbUrl} scale={model.scale} interactive />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          justifyContent: "space-between",
          borderTop: "1px solid var(--line)",
          paddingTop: 16,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "1.5rem",
              margin: "0 0 6px",
            }}
          >
            {model.name}
          </h1>
          {model.description && (
            <p style={{ margin: 0, color: "var(--text-muted)", maxWidth: 560 }}>
              {model.description}
            </p>
          )}
        </div>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--accent)",
            textAlign: "right",
          }}
        >
          FORMAT: GLB
          <br />
          <span style={{ color: "var(--text-muted)" }}>
            przeciągnij = obrót · scroll = zoom
          </span>
        </div>
      </div>
    </div>
  );
}
