export interface Model3D {
  id: string;
  name: string;
  /** Ścieżka do pliku .glb, np. w /public/models */
  glbUrl: string;
  /** Krótki opis wyświetlany na karcie i w widoku szczegółowym */
  description?: string;
  /**
   * Opcjonalny dodatkowy mnożnik skali (rzadko potrzebny).
   * Model jest teraz auto-dopasowywany do stałego rozmiaru w kadrze,
   * niezależnie od jednostek zapisanych w pliku FBX - to pole służy
   * tylko do ręcznej dostrójki "na oko", jeśli auto-dopasowanie
   * (oparte na najdłuższym boku bryły) da wynik, który wizualnie
   * nie pasuje do innych modeli w galerii.
   */
  scale?: number;
}
