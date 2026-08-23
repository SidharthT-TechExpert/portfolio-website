import { Component, ElementRef, OnInit, OnDestroy, NgZone, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import * as THREE from 'three';

@Component({
  selector: 'app-three-background',
  standalone: true,
  imports: [CommonModule],
  template: `
    <canvas #canvas class="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70"></canvas>
  `,
  styles: [`
    :host {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
    }
  `]
})
export class ThreeBackgroundComponent implements OnInit, OnDestroy {
  @ViewChild('canvas', { static: true }) canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private animationFrameId: number | null = null;

  // 3D Objects
  private particlesMesh!: THREE.Points;
  private linesMesh!: THREE.LineSegments;
  private floatingShapes: THREE.Mesh[] = [];

  // Mouse & Parallax
  private mouseX = 0;
  private mouseY = 0;
  private targetX = 0;
  private targetY = 0;

  // Particle positions for lines
  private particlePositions!: Float32Array;
  private particleCount = 110;
  private maxDistance = 135;

  constructor(private ngZone: NgZone) {}

  ngOnInit(): void {
    this.ngZone.runOutsideAngular(() => {
      this.initThree();
      this.animate();
    });
  }

  ngOnDestroy(): void {
    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    if (this.renderer) {
      this.renderer.dispose();
    }
    if (this.scene) {
      this.scene.clear();
    }
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(event: MouseEvent): void {
    this.mouseX = (event.clientX - window.innerWidth / 2) * 0.04;
    this.mouseY = (event.clientY - window.innerHeight / 2) * 0.04;
  }

  @HostListener('window:resize', [])
  onResize(): void {
    if (!this.renderer || !this.camera) return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }

  private initThree(): void {
    const width = window.innerWidth;
    const height = window.innerHeight;

    // Scene & Camera
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(60, width / height, 1, 2000);
    this.camera.position.z = 420;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvasRef.nativeElement,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(width, height);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    // 1. Luxury Constellation Particles
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(this.particleCount * 3);
    const colors = new Float32Array(this.particleCount * 3);

    // Luxury palette: Royal Indigo, Amethyst, Champagne Gold, Platinum
    const colorIndigo = new THREE.Color(0x6366f1);
    const colorAmethyst = new THREE.Color(0x8b5cf6);
    const colorGold = new THREE.Color(0xf59e0b);
    const colorPlatinum = new THREE.Color(0xe2e8f0);

    for (let i = 0; i < this.particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 950;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 750;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 550;

      const rand = Math.random();
      const selectedColor = rand < 0.45 ? colorIndigo : (rand < 0.75 ? colorAmethyst : (rand < 0.9 ? colorGold : colorPlatinum));
      colors[i * 3] = selectedColor.r;
      colors[i * 3 + 1] = selectedColor.g;
      colors[i * 3 + 2] = selectedColor.b;
    }

    this.particlePositions = positions;
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 3.5,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending
    });

    this.particlesMesh = new THREE.Points(particleGeometry, particleMaterial);
    this.scene.add(this.particlesMesh);

    // 2. Connecting Lines
    const linesGeometry = new THREE.BufferGeometry();
    const maxLineSegments = (this.particleCount * (this.particleCount - 1)) / 2;
    const linePositions = new Float32Array(maxLineSegments * 6);
    const lineColors = new Float32Array(maxLineSegments * 6);

    linesGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3).setUsage(THREE.DynamicDrawUsage));
    linesGeometry.setAttribute('color', new THREE.BufferAttribute(lineColors, 3).setUsage(THREE.DynamicDrawUsage));

    const linesMaterial = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending
    });

    this.linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    this.scene.add(this.linesMesh);

    // 3. Floating Wireframe Geometric Shapes
    const wireframeIndigo = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      wireframe: true,
      transparent: true,
      opacity: 0.2
    });

    const wireframeGold = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.15
    });

    const icosahedron = new THREE.Mesh(new THREE.IcosahedronGeometry(48, 1), wireframeIndigo);
    icosahedron.position.set(-290, 130, -90);
    this.scene.add(icosahedron);
    this.floatingShapes.push(icosahedron);

    const dodecahedron = new THREE.Mesh(new THREE.DodecahedronGeometry(36, 1), wireframeGold);
    dodecahedron.position.set(330, -130, -70);
    this.scene.add(dodecahedron);
    this.floatingShapes.push(dodecahedron);

    const torus = new THREE.Mesh(new THREE.TorusGeometry(32, 7, 8, 24), wireframeIndigo);
    torus.position.set(250, 190, -110);
    this.scene.add(torus);
    this.floatingShapes.push(torus);
  }

  private animate = (): void => {
    this.animationFrameId = requestAnimationFrame(this.animate);

    // Damped camera tracking
    this.targetX += (this.mouseX - this.targetX) * 0.04;
    this.targetY += (this.mouseY - this.targetY) * 0.04;

    this.camera.position.x = this.targetX;
    this.camera.position.y = -this.targetY;
    this.camera.lookAt(this.scene.position);

    // Rotate particles gently
    if (this.particlesMesh) {
      this.particlesMesh.rotation.y += 0.0005;
      this.particlesMesh.rotation.x += 0.0002;
    }

    // Rotate floating geometric shapes
    this.floatingShapes.forEach((shape, index) => {
      shape.rotation.x += 0.004 * (index + 1);
      shape.rotation.y += 0.006 * (index + 1);
      shape.position.y += Math.sin(Date.now() * 0.001 + index) * 0.12;
    });

    // Update connecting lines dynamically
    this.updateLines();

    this.renderer.render(this.scene, this.camera);
  };

  private updateLines(): void {
    if (!this.linesMesh || !this.particlePositions) return;

    const positions = this.particlePositions;
    const linePosAttr = this.linesMesh.geometry.getAttribute('position') as THREE.BufferAttribute;
    const lineColAttr = this.linesMesh.geometry.getAttribute('color') as THREE.BufferAttribute;
    const linePosArray = linePosAttr.array as Float32Array;
    const lineColArray = lineColAttr.array as Float32Array;

    let lineIndex = 0;
    const color = new THREE.Color(0x6366f1);

    for (let i = 0; i < this.particleCount; i++) {
      const p1x = positions[i * 3];
      const p1y = positions[i * 3 + 1];
      const p1z = positions[i * 3 + 2];

      for (let j = i + 1; j < this.particleCount; j++) {
        const p2x = positions[j * 3];
        const p2y = positions[j * 3 + 1];
        const p2z = positions[j * 3 + 2];

        const dx = p1x - p2x;
        const dy = p1y - p2y;
        const dz = p1z - p2z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < this.maxDistance) {
          const alpha = 1.0 - dist / this.maxDistance;

          linePosArray[lineIndex * 6] = p1x;
          linePosArray[lineIndex * 6 + 1] = p1y;
          linePosArray[lineIndex * 6 + 2] = p1z;
          linePosArray[lineIndex * 6 + 3] = p2x;
          linePosArray[lineIndex * 6 + 4] = p2y;
          linePosArray[lineIndex * 6 + 5] = p2z;

          lineColArray[lineIndex * 6] = color.r * alpha;
          lineColArray[lineIndex * 6 + 1] = color.g * alpha;
          lineColArray[lineIndex * 6 + 2] = color.b * alpha;
          lineColArray[lineIndex * 6 + 3] = color.r * alpha;
          lineColArray[lineIndex * 6 + 4] = color.g * alpha;
          lineColArray[lineIndex * 6 + 5] = color.b * alpha;

          lineIndex++;
        }
      }
    }

    this.linesMesh.geometry.setDrawRange(0, lineIndex * 2);
    linePosAttr.needsUpdate = true;
    lineColAttr.needsUpdate = true;
  }
}
