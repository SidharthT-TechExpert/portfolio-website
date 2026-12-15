import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 45 : 90;
    const maxDistance = isMobile ? 110 : 135;

    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;
    let animationFrameId = 0;

    const width = window.innerWidth;
    const height = window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 1, 2000);
    camera.position.z = 420;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: !isMobile,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));

    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorIndigo = new THREE.Color(0x6366f1);
    const colorAmethyst = new THREE.Color(0x8b5cf6);
    const colorGold = new THREE.Color(0xf59e0b);
    const colorPlatinum = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 950;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 750;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 550;

      const rand = Math.random();
      const selected =
        rand < 0.45 ? colorIndigo : rand < 0.75 ? colorAmethyst : rand < 0.9 ? colorGold : colorPlatinum;
      colors[i * 3] = selected.r;
      colors[i * 3 + 1] = selected.g;
      colors[i * 3 + 2] = selected.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 3.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particlesMesh);

    const linesGeometry = new THREE.BufferGeometry();
    const maxLineSegments = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxLineSegments * 6);
    const lineColors = new Float32Array(maxLineSegments * 6);

    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    const wireframeIndigo = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.16,
    });
    const wireframeGold = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
    });

    const icosahedron = new THREE.Mesh(new THREE.IcosahedronGeometry(46, 1), wireframeIndigo);
    icosahedron.position.set(-290, 130, -90);
    scene.add(icosahedron);

    const dodecahedron = new THREE.Mesh(new THREE.DodecahedronGeometry(34, 1), wireframeGold);
    dodecahedron.position.set(330, -130, -70);
    scene.add(dodecahedron);

    const floatingShapes = [icosahedron, dodecahedron];
    const lineColor = new THREE.Color(0x6366f1);

    // Compute static connection lines once since particle positions stay fixed relative to mesh
    const buildLines = () => {
      const linePosAttr = linesMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
      const lineColAttr = linesMesh.geometry.getAttribute('color') as THREE.BufferAttribute;
      const linePosArray = linePosAttr.array as Float32Array;
      const lineColArray = lineColAttr.array as Float32Array;

      let lineIndex = 0;
      for (let i = 0; i < particleCount; i++) {
        const p1x = positions[i * 3];
        const p1y = positions[i * 3 + 1];
        const p1z = positions[i * 3 + 2];

        for (let j = i + 1; j < particleCount; j++) {
          const p2x = positions[j * 3];
          const p2y = positions[j * 3 + 1];
          const p2z = positions[j * 3 + 2];

          const dx = p1x - p2x;
          const dy = p1y - p2y;
          const dz = p1z - p2z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          if (dist < maxDistance) {
            const alpha = 1.0 - dist / maxDistance;

            linePosArray[lineIndex * 6] = p1x;
            linePosArray[lineIndex * 6 + 1] = p1y;
            linePosArray[lineIndex * 6 + 2] = p1z;
            linePosArray[lineIndex * 6 + 3] = p2x;
            linePosArray[lineIndex * 6 + 4] = p2y;
            linePosArray[lineIndex * 6 + 5] = p2z;

            lineColArray[lineIndex * 6] = lineColor.r * alpha;
            lineColArray[lineIndex * 6 + 1] = lineColor.g * alpha;
            lineColArray[lineIndex * 6 + 2] = lineColor.b * alpha;
            lineColArray[lineIndex * 6 + 3] = lineColor.r * alpha;
            lineColArray[lineIndex * 6 + 4] = lineColor.g * alpha;
            lineColArray[lineIndex * 6 + 5] = lineColor.b * alpha;

            lineIndex++;
          }
        }
      }

      linesMesh.geometry.setDrawRange(0, lineIndex * 2);
      linePosAttr.needsUpdate = true;
      lineColAttr.needsUpdate = true;
    };

    buildLines();

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      const animateScene = () => {
        animationFrameId = requestAnimationFrame(animateScene);

        targetX += (mouseX - targetX) * 0.04;
        targetY += (mouseY - targetY) * 0.04;

        camera.position.x = targetX;
        camera.position.y = -targetY;
        camera.lookAt(scene.position);

        particlesMesh.rotation.y += 0.00035;
        linesMesh.rotation.y += 0.00035;

        floatingShapes.forEach((shape, index) => {
          shape.rotation.x += 0.0025 * (index + 1);
          shape.rotation.y += 0.0035 * (index + 1);
        });

        renderer.render(scene, camera);
      };

      animateScene();
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (isMobile || prefersReducedMotion) return;
      mouseX = (event.clientX - window.innerWidth / 2) * 0.03;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.03;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      if (prefersReducedMotion) {
        renderer.render(scene, camera);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      particleGeometry.dispose();
      particleMaterial.dispose();
      linesGeometry.dispose();
      linesMaterial.dispose();
      wireframeIndigo.dispose();
      wireframeGold.dispose();
      floatingShapes.forEach((shape) => shape.geometry.dispose());
      renderer.dispose();
      scene.clear();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-60"
    />
  );
}
