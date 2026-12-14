import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const particleCount = 110;
    const maxDistance = 135;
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

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // Constellation particles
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
      size: 3.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });

    const particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particlesMesh);

    // Connecting lines
    const linesGeometry = new THREE.BufferGeometry();
    const maxLineSegments = (particleCount * (particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxLineSegments * 6);
    const lineColors = new Float32Array(maxLineSegments * 6);

    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // Floating wireframe geometric shapes
    const wireframeIndigo = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.2,
    });
    const wireframeGold = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });

    const icosahedron = new THREE.Mesh(new THREE.IcosahedronGeometry(48, 1), wireframeIndigo);
    icosahedron.position.set(-290, 130, -90);
    scene.add(icosahedron);

    const dodecahedron = new THREE.Mesh(new THREE.DodecahedronGeometry(36, 1), wireframeGold);
    dodecahedron.position.set(330, -130, -70);
    scene.add(dodecahedron);

    const torus = new THREE.Mesh(new THREE.TorusGeometry(32, 7, 8, 24), wireframeIndigo);
    torus.position.set(250, 190, -110);
    scene.add(torus);

    const floatingShapes = [icosahedron, dodecahedron, torus];
    const lineColor = new THREE.Color(0x6366f1);

    const updateLines = () => {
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

    const animateScene = () => {
      animationFrameId = requestAnimationFrame(animateScene);

      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      camera.position.x = targetX;
      camera.position.y = -targetY;
      camera.lookAt(scene.position);

      particlesMesh.rotation.y += 0.0005;
      particlesMesh.rotation.x += 0.0002;

      floatingShapes.forEach((shape, index) => {
        shape.rotation.x += 0.004 * (index + 1);
        shape.rotation.y += 0.006 * (index + 1);
        shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.12;
      });

      updateLines();
      renderer.render(scene, camera);
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX - window.innerWidth / 2) * 0.04;
      mouseY = (event.clientY - window.innerHeight / 2) * 0.04;
    };

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);
    animateScene();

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

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70" />;
}
