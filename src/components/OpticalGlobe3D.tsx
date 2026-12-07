"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface OpticalGlobe3DProps {
  className?: string;
}

/**
 * Cena WebGL 3D procedural com Three.js inspirada na identidade óptica da LocalLens:
 * - Esfera geodésica translúcida + nuvem de ~420 nós B2B (Ocean Blue #2563EB -> Cyan #06B6D4)
 * - 3 anéis de abertura óptica girando em eixos inclinados (ecoando o BrandMark)
 * - Fagulhas orbitais Coral Orange (#F97316) simbolizando leads de alta intenção
 * - Paralaxe suave com inércia ao mover o mouse · DPR limitado a [1, 2] para 60fps
 */
export function OpticalGlobe3D({ className = "" }: OpticalGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 8.6);

    // Grupo principal posicionado levemente à direita no desktop para equilibrar com o texto do Hero
    const rootGroup = new THREE.Group();
    const updateRootOffset = (w: number) => {
      rootGroup.position.x = w >= 1024 ? 2.15 : 0;
      rootGroup.position.y = w >= 1024 ? 0.1 : -0.4;
      const sc = w >= 1280 ? 1.06 : w >= 768 ? 0.92 : 0.72;
      rootGroup.scale.setScalar(sc);
    };
    updateRootOffset(width);
    scene.add(rootGroup);

    // 1. Esfera geodésica wireframe translúcida (núcleo de dados)
    const coreGeo = new THREE.IcosahedronGeometry(2.15, 2);
    const wireGeo = new THREE.WireframeGeometry(coreGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.2,
    });
    const wireSphere = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(wireSphere);

    // Esfera interna sutil com brilho azul profundo
    const innerGeo = new THREE.SphereGeometry(1.98, 32, 32);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x1d4ed8,
      transparent: true,
      opacity: 0.12,
    });
    const innerSphere = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerSphere);

    // 2. Nuvem de pontos de empresas (distribuição Fibonacci uniforme na esfera)
    const pointCount = 440;
    const positions = new Float32Array(pointCount * 3);
    const colors = new Float32Array(pointCount * 3);
    const cBlue = new THREE.Color(0x2563eb);
    const cSky = new THREE.Color(0x38bdf8);
    const cCyan = new THREE.Color(0x06b6d4);
    const cCoral = new THREE.Color(0xf97316);

    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const hotspotVectors: THREE.Vector3[] = [];

    for (let i = 0; i < pointCount; i++) {
      const y = 1 - (i / (pointCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const r = 2.22 + (i % 7 === 0 ? 0.12 : 0);
      const x = Math.cos(theta) * radiusAtY * r;
      const z = Math.sin(theta) * radiusAtY * r;
      const py = y * r;

      positions[i * 3] = x;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = z;

      let chosen = cSky;
      if (i % 19 === 0) {
        chosen = cCoral;
        hotspotVectors.push(new THREE.Vector3(x, py, z));
      } else if (i % 3 === 0) {
        chosen = cCyan;
      } else if (i % 2 === 0) {
        chosen = cBlue;
      }

      colors[i * 3] = chosen.r;
      colors[i * 3 + 1] = chosen.g;
      colors[i * 3 + 2] = chosen.b;
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.075,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dataCloud = new THREE.Points(pointsGeo, pointsMat);
    rootGroup.add(dataCloud);

    // 3. Arcos luminosos conectando pontos quentes (cruzamento de dados RFB x Google x IA)
    const arcMaterials: THREE.LineBasicMaterial[] = [];
    const arcGeometries: THREE.BufferGeometry[] = [];
    const arcsGroup = new THREE.Group();
    const maxArcs = Math.min(14, Math.floor(hotspotVectors.length / 2));

    for (let i = 0; i < maxArcs; i++) {
      const p1 = hotspotVectors[i];
      const p2 = hotspotVectors[(i * 3 + 5) % hotspotVectors.length];
      const mid = new THREE.Vector3()
        .addVectors(p1, p2)
        .multiplyScalar(0.5)
        .normalize()
        .multiplyScalar(2.85 + (i % 3) * 0.25);

      const curve = new THREE.QuadraticBezierCurve3(p1, mid, p2);
      const pts = curve.getPoints(32);
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: i % 3 === 0 ? 0xf97316 : 0x22d3ee,
        transparent: true,
        opacity: i % 3 === 0 ? 0.48 : 0.3,
        blending: THREE.AdditiveBlending,
      });
      arcGeometries.push(geo);
      arcMaterials.push(mat);
      arcsGroup.add(new THREE.Line(geo, mat));
    }
    rootGroup.add(arcsGroup);

    // 4. Três anéis ópticos 3D inclinados (assinatura visual do BrandMark LocalLens)
    const ring1Geo = new THREE.TorusGeometry(2.85, 0.022, 16, 120, Math.PI * 1.48);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.set(Math.PI * 0.34, Math.PI * 0.18, 0);
    rootGroup.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(3.25, 0.015, 12, 120, Math.PI * 1.25);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.5,
      blending: THREE.AdditiveBlending,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.set(-Math.PI * 0.28, Math.PI * 0.42, 0.4);
    rootGroup.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(3.62, 0.012, 12, 100, Math.PI * 0.85);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.set(Math.PI * 0.44, -Math.PI * 0.25, 1.1);
    rootGroup.add(ring3);

    // 5. Fagulhas orbitais Coral Orange (como o ponto laranja no logo da LocalLens)
    const sparkGeo = new THREE.SphereGeometry(0.085, 16, 16);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xf97316,
    });
    const spark1 = new THREE.Mesh(sparkGeo, sparkMat);
    const spark2 = new THREE.Mesh(sparkGeo, sparkMat);
    spark2.scale.setScalar(0.65);
    rootGroup.add(spark1, spark2);

    // 6. Poeira estelar ambiente discreta em toda a cena
    const dustCount = 160;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 16;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const dustPoints = new THREE.Points(dustGeo, dustMat);
    scene.add(dustPoints);

    // Paralaxe suave com o cursor
    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetMouseX = nx * 0.35;
      targetMouseY = ny * 0.25;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 720;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);
      updateRootOffset(w);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      currentMouseX += (targetMouseX - currentMouseX) * 0.045;
      currentMouseY += (targetMouseY - currentMouseY) * 0.045;

      if (!prefersReducedMotion) {
        wireSphere.rotation.y = elapsed * 0.11;
        wireSphere.rotation.x = Math.sin(elapsed * 0.22) * 0.12;
        dataCloud.rotation.y = elapsed * 0.11;
        dataCloud.rotation.x = Math.sin(elapsed * 0.22) * 0.12;
        arcsGroup.rotation.y = elapsed * 0.11;
        arcsGroup.rotation.x = Math.sin(elapsed * 0.22) * 0.12;

        ring1.rotation.z = elapsed * 0.24;
        ring2.rotation.z = -elapsed * 0.17;
        ring3.rotation.z = elapsed * 0.31;

        spark1.position.set(
          Math.cos(elapsed * 0.72) * 2.85,
          Math.sin(elapsed * 0.72) * 1.65,
          Math.sin(elapsed * 0.72) * 2.15
        );
        spark2.position.set(
          Math.cos(-elapsed * 0.55 + 1.8) * 3.3,
          Math.sin(-elapsed * 0.55 + 1.8) * 2.1,
          Math.cos(-elapsed * 0.55) * 1.9
        );

        dustPoints.rotation.y = elapsed * 0.018;
      }

      rootGroup.rotation.y = currentMouseX * 0.75;
      rootGroup.rotation.x = -currentMouseY * 0.55;

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      coreGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      arcGeometries.forEach((g) => g.dispose());
      arcMaterials.forEach((m) => m.dispose());
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      ring3Geo.dispose();
      ring3Mat.dispose();
      sparkGeo.dispose();
      sparkMat.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
