"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { Cpu, Database, Server, Sparkles, Layers, ShieldCheck } from "lucide-react";

export const HeroScene3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 7;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group to hold all 3D objects
    const mainGroup = new THREE.Group();
    scene.add(mainGroup);

    // 1. Central Icosahedron Core (The Enterprise Engine)
    const coreGeometry = new THREE.IcosahedronGeometry(1.6, 1);
    const coreMaterial = new THREE.MeshStandardMaterial({
      color: 0x2563eb, // Cobalt Blue
      roughness: 0.2,
      metalness: 0.8,
      transparent: true,
      opacity: 0.75,
      wireframe: true,
    });
    const coreMesh = new THREE.Mesh(coreGeometry, coreMaterial);
    mainGroup.add(coreMesh);

    // Inner Solid Sphere Core
    const innerGeometry = new THREE.SphereGeometry(0.9, 24, 24);
    const innerMaterial = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.3,
      metalness: 0.9,
    });
    const innerMesh = new THREE.Mesh(innerGeometry, innerMaterial);
    mainGroup.add(innerMesh);

    // 2. Outer Orbiting Ring
    const ringGeometry = new THREE.TorusGeometry(2.5, 0.02, 16, 100);
    const ringMaterial = new THREE.MeshBasicMaterial({
      color: 0x93c5fd, // Light blue ring
      transparent: true,
      opacity: 0.4,
    });
    const ringMesh1 = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh1.rotation.x = Math.PI / 3;
    mainGroup.add(ringMesh1);

    const ringMesh2 = new THREE.Mesh(ringGeometry, ringMaterial);
    ringMesh2.rotation.y = Math.PI / 3;
    ringMesh2.rotation.z = Math.PI / 4;
    mainGroup.add(ringMesh2);

    // 3. Orbiting Satellite Nodes (Representing Microservices, AI, DB, Auth)
    const nodeCount = 6;
    const nodeGroup = new THREE.Group();
    mainGroup.add(nodeGroup);

    const nodeSpheres: THREE.Mesh[] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.18, 16, 16);
    const nodeColors = [0x2563eb, 0x10b981, 0x6366f1, 0x0ea5e9, 0xf59e0b, 0x3b82f6];

    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2;
      const radius = 2.4;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle * 1.5) * 0.8;
      const z = Math.sin(angle) * radius;

      const nodeMat = new THREE.MeshStandardMaterial({
        color: nodeColors[i % nodeColors.length],
        metalness: 0.5,
        roughness: 0.2,
      });

      const node = new THREE.Mesh(nodeGeometry, nodeMat);
      node.position.set(x, y, z);
      nodeGroup.add(node);
      nodeSpheres.push(node);

      // Connection Line to center
      const lineGeometry = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(x, y, z),
      ]);
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x94a3b8,
        transparent: true,
        opacity: 0.25,
      });
      const line = new THREE.Line(lineGeometry, lineMaterial);
      nodeGroup.add(line);
    }

    // 4. Floating Particles (Data Packets)
    const particleCount = 180;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 9;
      particlePositions[i + 1] = (Math.random() - 0.5) * 9;
      particlePositions[i + 2] = (Math.random() - 0.5) * 9;
    }

    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.04,
      color: 0x3b82f6,
      transparent: true,
      opacity: 0.6,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 5. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
    dirLight1.position.set(5, 8, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x3b82f6, 1.5);
    dirLight2.position.set(-5, -5, -2);
    scene.add(dirLight2);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);

      targetRotationY = x * 0.7;
      targetRotationX = y * 0.7;

      if (isDragging) {
        const deltaX = event.clientX - prevMouseX;
        const deltaY = event.clientY - prevMouseY;
        mainGroup.rotation.y += deltaX * 0.01;
        mainGroup.rotation.x += deltaY * 0.01;
      }
      prevMouseX = event.clientX;
      prevMouseY = event.clientY;
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    window.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = (performance.now() - startTime) * 0.001;

      // Continuous gentle rotation
      coreMesh.rotation.x = elapsedTime * 0.25;
      coreMesh.rotation.y = elapsedTime * 0.35;

      ringMesh1.rotation.z = elapsedTime * 0.15;
      ringMesh2.rotation.x = elapsedTime * -0.2;

      nodeGroup.rotation.y = elapsedTime * 0.3;

      // Pulse particles
      particles.rotation.y = elapsedTime * 0.05;

      // Damped mouse follow
      if (!isDragging) {
        mainGroup.rotation.y += (targetRotationY - mainGroup.rotation.y) * 0.05;
        mainGroup.rotation.x += (targetRotationX - mainGroup.rotation.x) * 0.05;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      resizeObserver.disconnect();

      coreGeometry.dispose();
      coreMaterial.dispose();
      innerGeometry.dispose();
      innerMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[450px] lg:h-[550px] flex items-center justify-center select-none">
      {/* 3D Canvas Mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        title="3D mimariyi döndürmek için tıklayıp sürükleyebilirsiniz"
      />

      {/* Floating Modern Floating Enterprise Badges around the 3D core */}
      <div className="absolute top-4 left-4 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/40 flex items-center gap-2.5 text-xs font-semibold text-slate-800 animate-bounce duration-1000">
        <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
          <Sparkles className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-mono">CORE ENGINE</div>
          <div className="font-semibold text-slate-900">AI & RAG Pipeline</div>
        </div>
      </div>

      <div className="absolute bottom-6 left-6 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/40 flex items-center gap-2.5 text-xs font-semibold text-slate-800">
        <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
          <Database className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-mono">DATA LAYER</div>
          <div className="font-semibold text-slate-900">PostgreSQL Multi-Tenant</div>
        </div>
      </div>

      <div className="absolute top-12 right-4 p-3 rounded-2xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-lg shadow-slate-200/40 flex items-center gap-2.5 text-xs font-semibold text-slate-800">
        <div className="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
          <Server className="w-4 h-4" />
        </div>
        <div>
          <div className="text-[10px] text-slate-400 font-mono">INFRASTRUCTURE</div>
          <div className="font-semibold text-slate-900">Docker & Zero-Downtime</div>
        </div>
      </div>

      {/* Helper text */}
      <div className="absolute bottom-2 right-4 text-[11px] font-mono text-slate-400 bg-white/80 px-2 py-1 rounded-md border border-slate-200/60 shadow-xs pointer-events-none">
        * 3D Mimari — Döndürmek için sürükleyin
      </div>
    </div>
  );
};
