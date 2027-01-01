"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroWebGLCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      // Fallback gracefully if WebGL is unavailable
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 540;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const group = new THREE.Group();
    // Position the 3D constellation slightly right on desktop so it frames the Hero text
    group.position.set(width >= 768 ? 2.1 : 0.4, 0.15, 0);
    scene.add(group);

    // 1. Wireframe geodesic core representing modular automation architecture
    const coreGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      wireframe: true,
      transparent: true,
      opacity: 0.14,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    group.add(coreMesh);

    // 2. Inner precision ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.014, 12, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x4f46e5,
      transparent: true,
      opacity: 0.16,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = Math.PI / 2.6;
    ringMesh.rotation.y = Math.PI / 6;
    group.add(ringMesh);

    // 3. AI Node Particle Constellation + Connecting Edges
    const isMobile = width < 768;
    const nodeCount = isMobile ? 36 : 64;
    const positions = new Float32Array(nodeCount * 3);
    const nodeVectors: THREE.Vector3[] = [];

    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const radius = 2.6 + (i % 3) * 0.45;
      const x = radius * Math.sin(phi) * Math.cos(theta);
      const y = radius * Math.sin(phi) * Math.sin(theta);
      const z = radius * Math.cos(phi);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      nodeVectors.push(new THREE.Vector3(x, y, z));
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x2563eb,
      size: isMobile ? 0.075 : 0.065,
      transparent: true,
      opacity: 0.55,
    });
    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    group.add(pointsMesh);

    // Connect nearby nodes to form an automation graph
    const linePositions: number[] = [];
    const maxDist = 2.05;
    for (let i = 0; i < nodeVectors.length; i++) {
      for (let j = i + 1; j < nodeVectors.length; j++) {
        if (nodeVectors[i].distanceTo(nodeVectors[j]) < maxDist) {
          linePositions.push(
            nodeVectors[i].x,
            nodeVectors[i].y,
            nodeVectors[i].z,
            nodeVectors[j].x,
            nodeVectors[j].y,
            nodeVectors[j].z
          );
        }
      }
    }
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(linePositions, 3)
    );
    const linesMat = new THREE.LineBasicMaterial({
      color: 0x64748b,
      transparent: true,
      opacity: 0.2,
    });
    const linesMesh = new THREE.LineSegments(linesGeo, linesMat);
    group.add(linesMesh);

    let pointerX = 0;
    let pointerY = 0;
    let scrollFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleScroll = () => {
      scrollFactor = Math.min(window.scrollY / 600, 1.5);
    };

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 540;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      group.position.x = w >= 768 ? 2.1 : 0.4;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      if (!renderer) return;
      const elapsed = clock.getElapsedTime();

      coreMesh.rotation.y = elapsed * 0.14 + scrollFactor * 0.9;
      coreMesh.rotation.x = elapsed * 0.08;

      ringMesh.rotation.z = elapsed * 0.18;

      pointsMesh.rotation.y = -elapsed * 0.08 + scrollFactor * 0.5;
      linesMesh.rotation.y = pointsMesh.rotation.y;

      // Smooth pointer parallax
      group.rotation.y += (pointerX * 0.28 - group.rotation.y) * 0.05;
      group.rotation.x += (-pointerY * 0.2 - group.rotation.x) * 0.05;

      // Subtle scroll depth push
      camera.position.z = 8.5 - scrollFactor * 1.1;
      group.position.y = 0.15 - scrollFactor * 0.45;

      renderer.render(scene, camera);
    };

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (!renderer) return;
        if (prefersReduced) {
          renderer.setAnimationLoop(null);
          return;
        }
        renderer.setAnimationLoop(isVisible ? renderFrame : null);
      },
      { threshold: 0.02 }
    );
    observer.observe(container);

    if (prefersReduced) {
      renderFrame();
    } else {
      renderer.setAnimationLoop(renderFrame);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);

      if (renderer) {
        renderer.setAnimationLoop(null);
        renderer.dispose();
        if (renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }

      coreGeo.dispose();
      coreMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
      linesGeo.dispose();
      linesMat.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden opacity-85"
    />
  );
}
