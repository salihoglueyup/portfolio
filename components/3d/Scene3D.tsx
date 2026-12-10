"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { CAMERA_CONFIGS, SectionId, SERVER_BLADES } from "@/lib/constants";

interface Scene3DProps {
  activeSection: SectionId;
}

export const Scene3D: React.FC<Scene3DProps> = ({ activeSection }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const activeSectionRef = useRef<SectionId>(activeSection);

  useEffect(() => {
    activeSectionRef.current = activeSection;
  }, [activeSection]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Scene with Deep Obsidian Studio Atmosphere
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x030706, 0.035);

    // 2. Camera Setup (Studio Telephoto Product Lens)
    const initialConfig = CAMERA_CONFIGS[activeSectionRef.current] || CAMERA_CONFIGS.hero;
    const camera = new THREE.PerspectiveCamera(
      40,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(...initialConfig.position);

    const targetPos = new THREE.Vector3(...initialConfig.position);
    const currentPos = new THREE.Vector3(...initialConfig.position);
    const targetLookAt = new THREE.Vector3(...initialConfig.lookAt);
    const currentLookAt = new THREE.Vector3(...initialConfig.lookAt);
    camera.lookAt(currentLookAt);

    // 3. Renderer with High Dynamic Range PBR Tone Mapping
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // 4. World Group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // Monolith Master Assembly
    const monolithGroup = new THREE.Group();
    worldGroup.add(monolithGroup);

    // ========================================================
    // A. PREMIUM PBR MATERIALS
    // ========================================================
    // Space-grade Brushed Titanium Chassis
    const titaniumMat = new THREE.MeshStandardMaterial({
      color: 0x18202c,
      roughness: 0.32,
      metalness: 0.9,
    });

    // Dark Smoked Obsidian Faceplate
    const faceplateMat = new THREE.MeshStandardMaterial({
      color: 0x0c1118,
      roughness: 0.18,
      metalness: 0.85,
    });

    // Precision Silver Chamfer Edge Trim
    const chromeTrimMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.15,
      metalness: 0.96,
    });

    // Copper / Gold Interconnect Accents
    const goldPinMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.25,
      metalness: 0.92,
    });

    // ========================================================
    // B. MODULAR SERVER BLADES (5 Precision Enterprise Modules)
    // ========================================================
    const bladeWidth = 3.8;
    const bladeHeight = 0.72;
    const bladeDepth = 2.8;

    const bladeGeo = new THREE.BoxGeometry(bladeWidth, bladeHeight, bladeDepth);
    const faceplateGeo = new THREE.BoxGeometry(bladeWidth * 0.94, bladeHeight * 0.82, 0.06);

    const ledsToAnimate: {
      mesh: THREE.Mesh;
      baseIntensity: number;
      speed: number;
      offset: number;
    }[] = [];

    const lightStripsToAnimate: {
      mesh: THREE.Mesh;
      speed: number;
      offset: number;
    }[] = [];

    SERVER_BLADES.forEach((bladeMeta, bladeIndex) => {
      const bladeSubGroup = new THREE.Group();
      bladeSubGroup.position.set(0, bladeMeta.yPos, 0);
      monolithGroup.add(bladeSubGroup);

      // 1. Main Chassis Box
      const chassisMesh = new THREE.Mesh(bladeGeo, titaniumMat);
      bladeSubGroup.add(chassisMesh);

      // 2. Front Faceplate Panel
      const faceplate = new THREE.Mesh(faceplateGeo, faceplateMat);
      faceplate.position.set(0, 0, bladeDepth / 2 + 0.035);
      bladeSubGroup.add(faceplate);

      // 3. Horizontal Recessed Server Status Light Pipe (Sleek neon line across face)
      const stripGeo = new THREE.BoxGeometry(bladeWidth * 0.75, 0.03, 0.03);
      const stripMat = new THREE.MeshStandardMaterial({
        color: bladeMeta.statusLedColor,
        emissive: bladeMeta.statusLedColor,
        emissiveIntensity: 1.2,
        roughness: 0.1,
      });
      const stripMesh = new THREE.Mesh(stripGeo, stripMat);
      stripMesh.position.set(0, -bladeHeight * 0.28, bladeDepth / 2 + 0.07);
      bladeSubGroup.add(stripMesh);

      lightStripsToAnimate.push({
        mesh: stripMesh,
        speed: 1.5 + bladeIndex * 0.4,
        offset: bladeIndex * 0.9,
      });

      // 4. Side Heat Dissipation Louvers (Brushed Metallic Ribs)
      const louverCount = 14;
      const louverGeo = new THREE.BoxGeometry(0.03, 0.015, bladeDepth * 0.72);
      for (let l = 0; l < louverCount; l++) {
        const ly = (l / louverCount - 0.5) * (bladeHeight * 0.7);
        const leftLouver = new THREE.Mesh(louverGeo, chromeTrimMat);
        leftLouver.position.set(-bladeWidth / 2 - 0.01, ly, 0);
        bladeSubGroup.add(leftLouver);

        const rightLouver = new THREE.Mesh(louverGeo, chromeTrimMat);
        rightLouver.position.set(bladeWidth / 2 + 0.01, ly, 0);
        bladeSubGroup.add(rightLouver);
      }

      // 5. LED Status Array on Front Panel (6 pin-point server LEDs)
      const ledCount = 6;
      const ledGeo = new THREE.SphereGeometry(0.048, 16, 16);
      const ledColors = [
        0x10b981, // Power: Steady Green
        0x34d399, // Net: Pulsing Mint
        0x06b6d4, // Bus: Cyan
        0x10b981, // Service: Emerald
        0xf59e0b, // IO: Amber
        0xffffff, // Telemetry: Crisp White
      ];

      for (let i = 0; i < ledCount; i++) {
        const ledColor = ledColors[i];
        const ledMat = new THREE.MeshStandardMaterial({
          color: ledColor,
          emissive: ledColor,
          emissiveIntensity: 1.5,
          roughness: 0.1,
          metalness: 0.2,
        });

        const ledMesh = new THREE.Mesh(ledGeo, ledMat);
        const lx = -bladeWidth / 2 + 0.4 + i * 0.18;
        const ly = bladeHeight * 0.22;
        const lz = bladeDepth / 2 + 0.08;
        ledMesh.position.set(lx, ly, lz);
        bladeSubGroup.add(ledMesh);

        ledsToAnimate.push({
          mesh: ledMesh,
          baseIntensity: 1.4,
          speed: 2.2 + i * 1.8,
          offset: i * 0.7 + bladeIndex,
        });
      }

      // 6. Gold Bus Connection Terminal on front right
      const terminalGeo = new THREE.BoxGeometry(0.3, 0.14, 0.04);
      const terminal = new THREE.Mesh(terminalGeo, goldPinMat);
      terminal.position.set(bladeWidth / 2 - 0.38, bladeHeight * 0.2, bladeDepth / 2 + 0.08);
      bladeSubGroup.add(terminal);

      // Micro Point Light bouncing off each blade faceplate
      const bladePointLight = new THREE.PointLight(bladeMeta.statusLedColor, 0.4, 1.8);
      bladePointLight.position.set(0, 0, bladeDepth / 2 + 0.3);
      bladeSubGroup.add(bladePointLight);
    });

    // ========================================================
    // C. 4 ARCHITECTURAL RACK PILLARS (Chassis Support Railings)
    // ========================================================
    const columnHeight = 5.2;
    const columnGeo = new THREE.CylinderGeometry(0.05, 0.05, columnHeight, 16);
    const colX = bladeWidth / 2 + 0.08;
    const colZ = bladeDepth / 2 + 0.08;

    const columnPositions = [
      [-colX, colZ],
      [colX, colZ],
      [-colX, -colZ],
      [colX, -colZ],
    ];

    columnPositions.forEach(([cx, cz]) => {
      const col = new THREE.Mesh(columnGeo, chromeTrimMat);
      col.position.set(cx, 0, cz);
      monolithGroup.add(col);

      // Precision Aluminum End Caps
      const capGeo = new THREE.CylinderGeometry(0.075, 0.075, 0.1, 16);
      const topCap = new THREE.Mesh(capGeo, titaniumMat);
      topCap.position.set(cx, columnHeight / 2 + 0.05, cz);
      monolithGroup.add(topCap);

      const botCap = new THREE.Mesh(capGeo, titaniumMat);
      botCap.position.set(cx, -columnHeight / 2 - 0.05, cz);
      monolithGroup.add(botCap);
    });

    // ========================================================
    // D. STUDIO PEDESTAL PLATFORM & ARCHITECTURAL FLOOR RINGS
    // ========================================================
    const pedestalGeo = new THREE.CylinderGeometry(4.2, 4.5, 0.25, 64);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x070b10,
      roughness: 0.65,
      metalness: 0.5,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.set(0, -2.8, 0);
    worldGroup.add(pedestal);

    // Concentric Circular Floor Rings
    const floorRings = [4.8, 6.0, 7.5];
    floorRings.forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r, r + 0.015, 64);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 0 ? 0x10b981 : 0x1e293b,
        transparent: true,
        opacity: idx === 0 ? 0.35 : 0.2,
        side: THREE.DoubleSide,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.set(0, -2.78, 0);
      worldGroup.add(ringMesh);
    });

    // Floating Orbiting Fiber Optic Data Rings (2 concentric fine gold/silver rings)
    const orbitRing1Geo = new THREE.TorusGeometry(3.6, 0.012, 16, 120);
    const orbitRing1Mat = new THREE.MeshBasicMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.35,
    });
    const orbitRing1 = new THREE.Mesh(orbitRing1Geo, orbitRing1Mat);
    orbitRing1.rotation.x = Math.PI / 3;
    monolithGroup.add(orbitRing1);

    const orbitRing2Geo = new THREE.TorusGeometry(4.4, 0.01, 16, 120);
    const orbitRing2Mat = new THREE.MeshBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.25,
    });
    const orbitRing2 = new THREE.Mesh(orbitRing2Geo, orbitRing2Mat);
    orbitRing2.rotation.y = Math.PI / 2.5;
    orbitRing2.rotation.z = Math.PI / 5;
    monolithGroup.add(orbitRing2);

    // ========================================================
    // E. CINEMATIC STUDIO LIGHTING RIG (Apple Key, Front, Rim)
    // ========================================================
    // Soft Ambient Light (Shadow Fill)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    // 1. Direct Front Key Light (Illuminates the server front faceplates & LEDs)
    const frontKeyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    frontKeyLight.position.set(2, 4, 9);
    scene.add(frontKeyLight);

    // 2. Top-Right Studio Light
    const topKeyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    topKeyLight.position.set(7, 10, 5);
    scene.add(topKeyLight);

    // 3. The Signature Apple Rim Light (Creates razor-sharp metallic edge highlights)
    const rimLight = new THREE.DirectionalLight(0xe2e8f0, 2.5);
    rimLight.position.set(-8, 6, -7);
    scene.add(rimLight);

    // 4. Subtle Emerald Underglow (Bounces from pedestal)
    const emeraldBounce = new THREE.PointLight(0x10b981, 1.4, 8);
    emeraldBounce.position.set(0, -2.4, 2.2);
    scene.add(emeraldBounce);

    // 5. Delicate Studio Dust Particles
    const dustCount = 120;
    const dustPositions = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      dustPositions[i * 3] = (Math.random() - 0.5) * 16;
      dustPositions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      dustPositions[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      size: 0.04,
      color: 0xe2e8f0,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    });
    const dustParticles = new THREE.Points(dustGeo, dustMat);
    scene.add(dustParticles);

    // ========================================================
    // F. INTERACTIVE CONTROLS (360 Orbit Drag & Mouse Parallax)
    // ========================================================
    let mouseX = 0;
    let mouseY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let manualRotY = 0.2; // Initial front 3/4 angle showing LEDs
    let manualRotX = 0.08;
    let targetManualRotY = 0.2;
    let targetManualRotX = 0.08;

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = "touches" in e ? e.touches[0].clientX : e.clientX;
      const clientY = "touches" in e ? e.touches[0].clientY : e.clientY;

      const normX = (clientX / window.innerWidth) * 2 - 1;
      const normY = -(clientY / window.innerHeight) * 2 + 1;

      targetParallaxX = normX * 0.3;
      targetParallaxY = normY * 0.2;

      if (isDragging) {
        const deltaX = clientX - dragStartX;
        const deltaY = clientY - dragStartY;
        targetManualRotY += deltaX * 0.005;
        targetManualRotX += deltaY * 0.005;
        targetManualRotX = Math.max(-0.5, Math.min(0.5, targetManualRotX));
        dragStartX = clientX;
        dragStartY = clientY;
      }
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      dragStartX = "touches" in e ? e.touches[0].clientX : e.clientX;
      dragStartY = "touches" in e ? e.touches[0].clientY : e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    window.addEventListener("mousemove", onPointerMove);
    window.addEventListener("touchmove", onPointerMove);
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("touchstart", onPointerDown);
    window.addEventListener("mouseup", onPointerUp);
    window.addEventListener("touchend", onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // ========================================================
    // G. MAIN ANIMATION LOOP
    // ========================================================
    let animationFrameId: number;
    const startTime = performance.now();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const now = performance.now();
      const elapsed = (now - startTime) * 0.001;

      // 1. Camera interpolation
      const activeConf = CAMERA_CONFIGS[activeSectionRef.current] || CAMERA_CONFIGS.hero;
      targetPos.set(...activeConf.position);
      targetLookAt.set(...activeConf.lookAt);

      currentPos.lerp(targetPos, 0.04);
      currentLookAt.lerp(targetLookAt, 0.04);

      camera.position.copy(currentPos);
      camera.lookAt(currentLookAt);

      // 2. Damped rotation
      manualRotY += (targetManualRotY - manualRotY) * 0.08;
      manualRotX += (targetManualRotX - manualRotX) * 0.08;

      mouseX += (targetParallaxX - mouseX) * 0.05;
      mouseY += (targetParallaxY - mouseY) * 0.05;

      const idleSpin = isDragging ? 0 : Math.sin(elapsed * 0.3) * 0.05;
      monolithGroup.rotation.y = manualRotY + idleSpin + mouseX * 0.2;
      monolithGroup.rotation.x = manualRotX + mouseY * 0.12;

      // 3. Orbit Rings Rotation
      orbitRing1.rotation.z = elapsed * 0.15;
      orbitRing2.rotation.x = -elapsed * 0.12;

      // 4. Status LEDs Micro-Flicker (Realistic Server Hardware Activity)
      ledsToAnimate.forEach((item) => {
        const pulse =
          Math.sin(elapsed * item.speed + item.offset) * 0.35 +
          Math.cos(elapsed * item.speed * 2.2) * 0.15 +
          0.5;
        const mat = item.mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = item.baseIntensity * (0.6 + pulse * 0.5);
      });

      // 5. Light Strips Gentle Pulse
      lightStripsToAnimate.forEach((item) => {
        const stripPulse = Math.sin(elapsed * item.speed + item.offset) * 0.3 + 0.9;
        const mat = item.mesh.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = stripPulse;
      });

      // 6. Dust particle drift
      dustParticles.rotation.y = elapsed * 0.015;

      // 7. Render
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("touchstart", onPointerDown);
      window.removeEventListener("mouseup", onPointerUp);
      window.removeEventListener("touchend", onPointerUp);
      window.removeEventListener("resize", handleResize);

      bladeGeo.dispose();
      faceplateGeo.dispose();
      columnGeo.dispose();
      pedestalGeo.dispose();
      orbitRing1Geo.dispose();
      orbitRing2Geo.dispose();
      dustGeo.dispose();
      titaniumMat.dispose();
      faceplateMat.dispose();
      chromeTrimMat.dispose();
      goldPinMat.dispose();
      pedestalMat.dispose();
      orbitRing1Mat.dispose();
      orbitRing2Mat.dispose();
      dustMat.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="fixed inset-0 w-full h-full -z-0 pointer-events-auto cursor-grab active:cursor-grabbing select-none"
      title="Apple Pro Datacenter Monolith — 360° incelemek için tıklayıp sürükleyin"
    />
  );
};
