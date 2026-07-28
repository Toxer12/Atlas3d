# Galeria modeli 3D

React + react-three-fiber (Three.js) — lista modeli `.glb` z widokiem
szczegółowym (obrót/zoom myszką).

## Struktura

```
src/
  data/models.ts       <- lista modeli (edytuj tutaj)
  components/
    Viewer.tsx          <- canvas three.js + kontrolki + ramka HUD
    GlbModel.tsx          <- loader/centrowanie/auto-skalowanie pliku .glb
    ModelCard.tsx           <- kafelek na liście
  pages/
    Home.tsx                  <- siatka wszystkich modeli
    ModelView.tsx               <- pełny podgląd modelu
public/models/                    <- tu wrzucasz pliki .glb
```

## Dodawanie modelu

1. Wrzuć plik `.glb` do `public/models/`, np. `public/models/krzeslo.glb`.
2. Dodaj wpis w `src/data/models.ts`:

```ts
{
  id: "krzeslo",
  name: "Krzesło",
  glbUrl: "/models/krzeslo.glb",
  description: "Opcjonalny opis",
}
```

Model jest automatycznie skalowany tak, żeby zmieścić się w kadrze
(patrz `GlbModel.tsx`) — pole `scale` w danych modelu to tylko
opcjonalna ręczna dostrójka, w większości przypadków niepotrzebna.

## Uruchomienie lokalnie (bez Dockera)

```bash
npm install
npm run dev        # http://localhost:5173
```

## Uruchomienie w Dockerze

Tryb developerski (hot-reload, kod montowany z hosta):

```bash
docker compose up dev       # http://localhost:5173
```

Tryb produkcyjny (build + nginx):

```bash
docker compose up --build prod   # http://localhost:8080
```

## Dlaczego GLB

GLB (binarny glTF) to format zoptymalizowany pod dostarczanie modeli
w przeglądarce: kompaktowy, ma znormalizowane jednostki (metry) i —
w odróżnieniu od FBX — może w pełni osadzać tekstury i materiały
wewnątrz jednego pliku, więc nie ma ryzyka odwołań do plików na dysku
autora, których przeglądarka nie widzi.
