import { models } from "../data/models";
import { ModelCard } from "../components/ModelCard";

export function Home() {
  return (
    <div style={{ maxWidth: 1120, margin: "0 auto", padding: "48px 24px 80px" }}>
      <header style={{ marginBottom: 40 }}>
        <div
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.7rem",
            color: "var(--accent-2)",
            letterSpacing: "0.1em",
            marginBottom: 10,
          }}
        >
          KATALOG · {models.length}{" "}
          {models.length === 1 ? "MODEL" : "MODELI"}
        </div>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "2.25rem",
            fontWeight: 700,
            margin: 0,
            letterSpacing: "-0.01em",
          }}
        >
          Galeria modeli 3D
        </h1>
      </header>

      {models.length === 0 ? (
        <p style={{ color: "var(--text-muted)" }}>
          Brak modeli. Dodaj wpisy w{" "}
          <code style={{ fontFamily: "var(--font-mono)" }}>
            src/data/models.ts
          </code>
          .
        </p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 20,
          }}
        >
          {models.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      )}
    </div>
  );
}
