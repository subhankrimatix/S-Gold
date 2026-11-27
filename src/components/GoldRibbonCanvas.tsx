"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

interface GoldRibbonCanvasProps {
  /** Normalized pointer coordinates in [-0.5, 0.5] */
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  /** Optional ref to the HTML card inside the stage for responsive 3D occlusion & framing */
  cardRef?: React.RefObject<HTMLDivElement | null>;
  isDarkTheme?: boolean;
}

/**
 * Builds a smooth beveled 3D metallic ribbon geometry along a closed 3D elliptical curve
 * with a gentle sculptural twist so specular highlights glide continuously around the card.
 */
function createSculptedRibbonGeometry(
  rx: number,
  ry: number,
  zDepth: number,
  ribbonWidth: number,
  ribbonThickness: number,
  uSegments = 220,
  vSegments = 14
): THREE.BufferGeometry {
  const geometry = new THREE.BufferGeometry();
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Cross-section points around a rounded-bevel rectangle
  const profile: [number, number][] = [];
  for (let j = 0; j <= vSegments; j++) {
    const angle = (j / vSegments) * Math.PI * 2;
    const hw = ribbonWidth * 0.5;
    const ht = ribbonThickness * 0.5;
    // Superellipse for crisp chamfered metallic edges
    const cosA = Math.cos(angle);
    const sinA = Math.sin(angle);
    const px = Math.sign(cosA) * Math.pow(Math.abs(cosA), 0.35) * ht;
    const py = Math.sign(sinA) * Math.pow(Math.abs(sinA), 0.28) * hw;
    profile.push([px, py]);
  }

  const centerPoint = (t: number): THREE.Vector3 => {
    const theta = t * Math.PI * 2;
    const x = rx * Math.cos(theta);
    const y = ry * Math.sin(theta) + 0.16 * Math.sin(theta * 2);
    // Negative sin puts upper arc behind card (z < 0) and lower arc in front (z > 0)
    const z = -zDepth * Math.sin(theta + 0.35);
    return new THREE.Vector3(x, y, z);
  };

  for (let i = 0; i <= uSegments; i++) {
    const t = i / uSegments;
    const p = centerPoint(t);
    const pNext = centerPoint(t + 0.002);
    const tangent = pNext.clone().sub(p).normalize();

    const up = new THREE.Vector3(0, 0, 1);
    const binormal = new THREE.Vector3().crossVectors(tangent, up).normalize();
    const normal = new THREE.Vector3()
      .crossVectors(binormal, tangent)
      .normalize();

    // Gentle Mobius-like sculptural twist along the orbit
    const twistAngle = Math.sin(t * Math.PI * 2) * 0.55 + 0.42;
    const cosT = Math.cos(twistAngle);
    const sinT = Math.sin(twistAngle);

    for (let j = 0; j <= vSegments; j++) {
      const [lx, ly] = profile[j];
      const rxLocal = lx * cosT - ly * sinT;
      const ryLocal = lx * sinT + ly * cosT;

      const vertex = p
        .clone()
        .addScaledVector(normal, rxLocal)
        .addScaledVector(binormal, ryLocal);

      positions.push(vertex.x, vertex.y, vertex.z);
      uvs.push(t, j / vSegments);
    }
  }

  const ringCount = vSegments + 1;
  for (let i = 0; i < uSegments; i++) {
    for (let j = 0; j < vSegments; j++) {
      const a = i * ringCount + j;
      const b = (i + 1) * ringCount + j;
      const c = (i + 1) * ringCount + (j + 1);
      const d = i * ringCount + (j + 1);
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
  );
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/** Creates an invisible rounded rectangle occluder matching the frosted HTML card */
function createCardOccluderGeometry(w: number, h: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + w - radius, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + radius);
  shape.lineTo(x + w, y + h - radius);
  shape.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  shape.lineTo(x + radius, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return new THREE.ShapeGeometry(shape, 24);
}

export function GoldRibbonCanvas({
  pointerRef,
  cardRef,
  isDarkTheme = false,
}: GoldRibbonCanvasProps) {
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
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = isDarkTheme ? 1.18 : 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const width = container.clientWidth || 580;
    const height = container.clientHeight || 430;
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0, 9.6);

    // Studio environment map for lifelike metallic 24K gold reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;

    // Warm studio lighting rig
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.4);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6c978, 1.8);
    rimLight.position.set(-6, -3, 4);
    scene.add(rimLight);

    const garnetAccentLight = new THREE.PointLight(0x8e2432, 2.2, 16);
    garnetAccentLight.position.set(-4, -3.5, 3);
    scene.add(garnetAccentLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Shared 24K brushed metallic gold material
    const goldRibbonMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(0xe1b462),
      metalness: 0.96,
      roughness: 0.16,
      clearcoat: 0.7,
      clearcoatRoughness: 0.12,
      envMapIntensity: 1.45,
      side: THREE.DoubleSide,
    });

    const champagneWireMaterial = new THREE.MeshStandardMaterial({
      color: new THREE.Color(0xf0ce8b),
      metalness: 0.95,
      roughness: 0.2,
      envMapIntensity: 1.3,
    });

    // 1. Invisible depth occluder matching the tilted frosted Live Gold Rate card
    // Ensures upper ribbon arc passes cleanly BEHIND the card and lower arc sweeps IN FRONT
    const occluderGeom = createCardOccluderGeometry(5.5, 3.65, 0.36);
    const occluderMat = new THREE.MeshBasicMaterial({
      colorWrite: false,
      depthWrite: true,
    });
    const occluderMesh = new THREE.Mesh(occluderGeom, occluderMat);
    occluderMesh.position.set(-0.04, 0.12, 0);
    occluderMesh.rotation.z = (4 * Math.PI) / 180;
    occluderMesh.renderOrder = -1;
    rootGroup.add(occluderMesh);

    // 2. Primary Sculpted 3D Gold Ribbon wrapping the card
    const ribbonGeom = createSculptedRibbonGeometry(3.65, 2.05, 1.45, 0.34, 0.065);
    const ribbonMesh = new THREE.Mesh(ribbonGeom, goldRibbonMaterial);
    ribbonMesh.rotation.set(0.18, -0.1, 0.42);
    rootGroup.add(ribbonMesh);

    // 3. Secondary Fine Champagne Orbital Ring
    const wireRingGeom = new THREE.TorusGeometry(3.3, 0.014, 16, 180);
    const wireRingMesh = new THREE.Mesh(wireRingGeom, champagneWireMaterial);
    wireRingMesh.scale.set(1.18, 0.62, 1);
    wireRingMesh.rotation.set(-0.35, 0.25, 0.48);
    rootGroup.add(wireRingMesh);

    // 4. Floating 3D Gold Bullion Bar (representing instant gold valuation)
    const bullionGroup = new THREE.Group();
    const ingotGeom = new RoundedBoxGeometry(0.68, 0.34, 0.2, 4, 0.04);
    const ingotMesh = new THREE.Mesh(ingotGeom, goldRibbonMaterial);
    bullionGroup.add(ingotMesh);
    bullionGroup.position.set(2.95, 1.55, 0.85);
    bullionGroup.rotation.set(0.4, -0.5, 0.25);
    rootGroup.add(bullionGroup);

    // 5. Floating 3D Sovereign Gold Coins & Micro Pearls (pledged-gold liquidity)
    const coinGeom = new THREE.CylinderGeometry(0.26, 0.26, 0.055, 40);
    const coinRimGeom = new THREE.TorusGeometry(0.22, 0.015, 12, 40);

    const createGoldCoin = () => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(coinGeom, goldRibbonMaterial);
      const rimTop = new THREE.Mesh(coinRimGeom, champagneWireMaterial);
      rimTop.rotation.x = Math.PI / 2;
      rimTop.position.y = 0.028;
      group.add(body, rimTop);
      return group;
    };

    const coinA = createGoldCoin();
    coinA.position.set(-2.95, -1.35, 1.1);
    coinA.rotation.set(1.1, 0.3, -0.4);
    rootGroup.add(coinA);

    const coinB = createGoldCoin();
    coinB.scale.setScalar(0.76);
    coinB.position.set(2.8, -1.45, 0.95);
    coinB.rotation.set(0.85, -0.4, 0.5);
    rootGroup.add(coinB);

    // Floating specular gold spheres
    const sphereGeom = new THREE.SphereGeometry(0.085, 24, 24);
    const spheres: {
      mesh: THREE.Mesh;
      basePos: THREE.Vector3;
      speed: number;
      phase: number;
    }[] = [];

    const sphereConfigs = [
      { pos: new THREE.Vector3(-2.7, 1.35, 0.6), scale: 1.0, speed: 1.1, phase: 0 },
      { pos: new THREE.Vector3(3.35, -0.25, 0.8), scale: 0.72, speed: 1.4, phase: 1.8 },
      { pos: new THREE.Vector3(-1.45, -2.05, 1.25), scale: 0.62, speed: 1.25, phase: 3.1 },
    ];

    for (const cfg of sphereConfigs) {
      const m = new THREE.Mesh(sphereGeom, champagneWireMaterial);
      m.scale.setScalar(cfg.scale);
      m.position.copy(cfg.pos);
      rootGroup.add(m);
      spheres.push({
        mesh: m,
        basePos: cfg.pos,
        speed: cfg.speed,
        phase: cfg.phase,
      });
    }

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 580;
      const h = container.clientHeight || 430;
      const aspect = Math.max(0.5, w / h);

      camera.aspect = aspect;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);

      // Fit full 3D orbit (ribbon, bullion, coins) cleanly inside narrow mobile viewports
      const vFov = THREE.MathUtils.degToRad(camera.fov);
      const tanHalf = Math.tan(vFov / 2);
      const minWorldWidth = 8.4;
      const minWorldHeight = 5.4;
      const distForW = minWorldWidth / (2 * tanHalf * aspect);
      const distForH = minWorldHeight / (2 * tanHalf);
      camera.position.z = Math.max(9.6, distForW, distForH);

      // Sync depth occluder & subtle ribbon framing with the actual DOM card dimensions
      const cardEl = cardRef?.current;
      if (cardEl) {
        const containerRect = container.getBoundingClientRect();
        const cardRect = cardEl.getBoundingClientRect();
        if (containerRect.width > 0 && containerRect.height > 0) {
          const worldH = 2 * camera.position.z * tanHalf;
          const worldW = worldH * aspect;

          const cwPx = cardEl.offsetWidth || cardRect.width;
          const chPx = cardEl.offsetHeight || cardRect.height;
          const cw = (cwPx / containerRect.width) * worldW;
          const ch = (chPx / containerRect.height) * worldH;

          const cardCenterX = cardRect.left + cardRect.width / 2;
          const cardCenterY = cardRect.top + cardRect.height / 2;
          const containerCenterX = containerRect.left + containerRect.width / 2;
          const containerCenterY = containerRect.top + containerRect.height / 2;

          const cx = ((cardCenterX - containerCenterX) / containerRect.width) * worldW;
          const cy = -((cardCenterY - containerCenterY) / containerRect.height) * worldH;

          occluderMesh.position.set(cx, cy, 0);
          occluderMesh.scale.set(cw / 5.5, ch / 3.65, 1);

          const yFit = Math.max(1, Math.min(1.22, (ch / 3.65) * 0.96));
          ribbonMesh.scale.set(1, yFit, 1);
        }
      }
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    if (cardRef?.current) {
      resizeObserver.observe(cardRef.current);
    }

    let rafId = 0;
    const clock = new THREE.Clock();
    const targetRot = { x: 0, y: 0 };

    const animate = () => {
      const t = clock.getElapsedTime();

      // Smoothly ease toward pointer parallax
      targetRot.y = pointerRef.current.x * 0.24;
      targetRot.x = pointerRef.current.y * 0.18;

      rootGroup.rotation.y += (targetRot.y - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetRot.x - rootGroup.rotation.x) * 0.06;

      // Subtle living motion on ribbon, orbital ring, bullion ingot, and coins
      ribbonMesh.rotation.z = 0.42 + Math.sin(t * 0.55) * 0.035;
      ribbonMesh.rotation.y = -0.1 + Math.cos(t * 0.45) * 0.04;

      wireRingMesh.rotation.z = 0.48 - t * 0.08;
      wireRingMesh.rotation.x = -0.35 + Math.sin(t * 0.4) * 0.06;

      bullionGroup.position.y = 1.55 + Math.sin(t * 1.15) * 0.12;
      bullionGroup.rotation.y = -0.5 + t * 0.35;
      bullionGroup.rotation.x = 0.4 + Math.sin(t * 0.8) * 0.08;

      coinA.position.y = -1.35 + Math.cos(t * 1.2) * 0.11;
      coinA.rotation.z = -0.4 + t * 0.45;

      coinB.position.y = -1.45 + Math.sin(t * 1.35 + 1.2) * 0.1;
      coinB.rotation.z = 0.5 - t * 0.42;

      for (const s of spheres) {
        s.mesh.position.y =
          s.basePos.y + Math.sin(t * s.speed + s.phase) * 0.14;
      }

      // Orbiting warm specular highlight light for continuous metallic sheen
      keyLight.position.x = 5 * Math.cos(t * 0.35);
      keyLight.position.z = 6 + 2 * Math.sin(t * 0.35);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      occluderGeom.dispose();
      occluderMat.dispose();
      ribbonGeom.dispose();
      wireRingGeom.dispose();
      ingotGeom.dispose();
      coinGeom.dispose();
      coinRimGeom.dispose();
      sphereGeom.dispose();
      goldRibbonMaterial.dispose();
      champagneWireMaterial.dispose();
      envTex.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef, cardRef, isDarkTheme]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none absolute -inset-4 z-20 sm:-inset-10"
    />
  );
}
