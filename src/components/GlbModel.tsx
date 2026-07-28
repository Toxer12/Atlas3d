import { useEffect, useMemo } from "react";
import { useLoader } from "@react-three/fiber";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import * as THREE from "three";

interface GlbModelProps {
  url: string;
  /** Dodatkowy mnożnik skali NA WIERZCHU auto-dopasowania (rzadko potrzebny) */
  scale?: number;
  /** Docelowy rozmiar najdłuższego boku modelu w jednostkach sceny */
  targetSize?: number;
}

/**
 * Ładuje plik .glb, centruje go i AUTOMATYCZNIE dopasowuje skalę tak,
 * żeby najdłuższy bok bryły miał ~targetSize jednostek w scenie.
 *
 * glTF/GLB ma znormalizowane jednostki (metry) dużo bardziej konsekwentnie
 * niż FBX, więc w praktyce rzadziej trafiają się tu ekstremalne skale -
 * ale auto-dopasowanie zostaje, żeby różne modele (mały rekwizyt vs.
 * całe umeblowanie pokoju) i tak ładnie mieściły się w tym samym kadrze
 * bez ręcznego dostrajania każdego z osobna.
 */
export function GlbModel({ url, scale = 1, targetSize = 3 }: GlbModelProps) {
  const gltf = useLoader(GLTFLoader, url);

  const model = useMemo(() => gltf.scene.clone(true), [gltf]);

  useEffect(() => {
    // 1) Zmierz aktualny (world-space) rozmiar bryły.
    const box = new THREE.Box3().setFromObject(model);
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;

    // 2) Wylicz mnożnik, który sprowadza najdłuższy bok do targetSize,
    //    i zastosuj go NA WIERZCHU już istniejącej skali obiektu.
    const normalize = (targetSize / maxDim) * scale;
    model.scale.multiplyScalar(normalize);

    // 3) Dopiero po ustawieniu docelowej skali policz środek i wycentruj.
    const centeredBox = new THREE.Box3().setFromObject(model);
    const center = centeredBox.getCenter(new THREE.Vector3());
    model.position.sub(center);

    model.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        // Skany/eksporty bywają zapisane z niespójnymi normalnymi
        // (część wierzchołków ma normalną wskazującą w złą stronę).
        // Przy smooth shadingu taki błąd nie znika - rozlewa się
        // gradientem na sąsiednie ścianki, dając wrażenie "dziury"
        // albo prześwitu. computeVertexNormals() ignoruje zapisane
        // w pliku normalne i liczy je od nowa na podstawie faktycznego
        // ułożenia trójkątów, co zwykle to naprawia.
        mesh.geometry.computeVertexNormals();

        // DoubleSide zostaje jako dodatkowe zabezpieczenie na wypadek
        // odwróconego "nawijania" (winding order) samych trójkątów,
        // czego computeVertexNormals nie naprawia.
        const materials = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        materials.forEach((mat) => {
          mat.side = THREE.DoubleSide;
        });
      }
    });
  }, [model, scale, targetSize]);

  return <primitive object={model} />;
}
