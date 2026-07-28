import type { Model3D } from "../types";

/**
 * Lista modeli 3D.
 * Pliki .glb wrzuć do `public/models/` i podaj tu ścieżkę względną,
 * np. plik public/models/krzeslo.glb -> glbUrl: "/models/krzeslo.glb"
 *
 * Model jest auto-dopasowywany do stałego rozmiaru w kadrze (patrz
 * GlbModel.tsx), więc pole `scale` zwykle NIE jest potrzebne - zostaw
 * je tylko jako opcjonalną ręczną dostrójkę.
 */
export const models: Model3D[] = [
  {
    id: "kosc",
    name: "Kość miednicza",
    glbUrl: "/models/Kosc.glb",
    description: "Skonwertowany z oryginalnego pliku .fbx.",
  },
  {
    id: "lawka",
    name: "Ławka",
    glbUrl: "/models/Lawka.glb",
  },
];
