import { useEffect, useRef, type MouseEvent } from 'react';
import * as THREE from 'three';
import { FEATURED_PROJECTS, PROFILE } from '../data/portfolio';
import { scrollToSection } from '../hooks/usePortfolioEffects';

interface HeroProps {
  activeProjectId: string;
  onSelectProjectId: (id: string) => void;
  onInspectProject: (id: string) => void;
}

interface OrbitState {
  orbit: 'inner' | 'outer';
  angle: number;
  speed: number;
}

const INITIAL_PLANET_STATE: Record<string, OrbitState> = {
  quickbite: { orbit: 'outer', angle: -0.35, speed: 0.065 },
  'speak-and-shine': { orbit: 'inner', angle: 2.05, speed: -0.115 },
  'hired-tms': { orbit: 'outer', angle: 2.85, speed: 0.065 },
  doga: { orbit: 'outer', angle: -1.85, speed: 0.065 },
  electro: { orbit: 'inner', angle: -1.09, speed: -0.115 },
  'attendance-tracker': { orbit: 'outer', angle: 1.25, speed: 0.065 },
};

const ORBIT_LABELS: Record<string, string> = {
  quickbite: 'QUICKBITE',
  doga: 'DOGA',
  'hired-tms': 'HIRED TMS',
  electro: 'ELECTRO',
  'speak-and-shine': 'SPEAK & SHINE',
  'attendance-tracker': 'ATTENDANCE TRACKER',
};

function toStageCoords(stage: HTMLDivElement, clientX: number, clientY: number) {
  const rect = stage.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / (rect.width || 640)) * 640,
    y: ((clientY - rect.top) / (rect.height || 400)) * 400,
  };
}

function toLocalEllipse(sx: number, sy: number, rotDeg: number) {
  const dx = sx - 320;
  const dy = sy - 200;
  const rad = (-rotDeg * Math.PI) / 180;
  return {
    lx: dx * Math.cos(rad) - dy * Math.sin(rad),
    ly: dx * Math.sin(rad) + dy * Math.cos(rad),
  };
}

export function Hero({ activeProjectId, onSelectProjectId, onInspectProject }: HeroProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const orbitOuterFrontRef = useRef<SVGEllipseElement | null>(null);
  const orbitOuterBackRef = useRef<SVGEllipseElement | null>(null);
  const orbitInnerFrontRef = useRef<SVGEllipseElement | null>(null);
  const orbitInnerBackRef = useRef<SVGEllipseElement | null>(null);
  const clipOuterRectRef = useRef<SVGRectElement | null>(null);
  const clipInnerRectRef = useRef<SVGRectElement | null>(null);
  const nodeRefs = useRef<Record<string, SVGGElement | null>>({});

  const activeIdRef = useRef(activeProjectId);
  activeIdRef.current = activeProjectId;
  const onSelectRef = useRef(onSelectProjectId);
  onSelectRef.current = onSelectProjectId;

  const activeProject =
    FEATURED_PROJECTS.find((p) => p.id === activeProjectId) ?? FEATURED_PROJECTS[0];

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render2DFallback = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = canvas.clientWidth || 640;
      const height = canvas.clientHeight || 400;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const cx = width / 2;
      const cy = height / 2;
      const radius = Math.min(width, height) * 0.3;

      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = '#0C0C0E';
      ctx.fill();
      ctx.strokeStyle = 'rgba(241, 236, 227, 0.10)';
      ctx.lineWidth = 0.85;
      ctx.stroke();

      const points = 1800;
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      for (let i = 0; i < points; i++) {
        const y = 1 - (i / (points - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        const x = Math.cos(theta) * r;
        const z = Math.sin(theta) * r;
        if (z < 0) continue;
        const light = x * -0.52 + y * -0.58 + z * 0.62;
        if (light < -0.04) continue;
        const alpha = Math.min(0.85, Math.max(0.08, (light + 0.08) * 0.72));
        const dotSize = 0.45 + light * 0.45;
        ctx.beginPath();
        ctx.arc(cx + x * radius, cy + y * radius, Math.max(0.45, dotSize), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(241, 236, 227, ${alpha.toFixed(2)})`;
        ctx.fill();
      }
    };

    const planetState: Record<string, OrbitState> = Object.fromEntries(
      Object.entries(INITIAL_PLANET_STATE).map(([k, v]) => [k, { ...v }])
    );

    const orbitCfg = {
      outer: { cx: 320, cy: 200, rx: 236 },
      inner: { cx: 320, cy: 200, rx: 168 },
    };

    let targetRotY = 0.45;
    let targetRotX = 0.18;
    let currentRotY = 0.45;
    let currentRotX = 0.18;

    let outerDragTargetYaw = 0;
    let outerDragTargetPitch = 0;
    let outerDragYaw = 0;
    let outerDragPitch = 0;
    let outerDragTargetRot = -11;
    let outerDragRot = -11;

    let innerDragTargetYaw = 0;
    let innerDragTargetPitch = 0;
    let innerDragYaw = 0;
    let innerDragPitch = 0;
    let innerDragTargetRot = 14;
    let innerDragRot = 14;

    let currentOuterRy = 88;
    let currentInnerRy = 64;
    let currentOuterRotDeg = -11;
    let currentInnerRotDeg = 14;

    let parallaxX = 0;
    let parallaxY = 0;
    let targetParallaxX = 0;
    let targetParallaxY = 0;

    let isDragging = false;
    let dragTarget: 'planet' | 'outer' | 'inner' | 'node' | null = null;
    let dragNodeKey: string | null = null;
    let dragMoved = false;
    let totalDragDist = 0;
    let activePointerId: number | null = null;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let orbitsPaused = false;
    let inViewport = true;
    let tabVisible = !document.hidden;
    let rafId: number | null = null;
    let lastTime: number | null = null;

    // Initialize Three.js sphere (with clean 2D fallback if WebGL is unavailable)
    let renderer: THREE.WebGLRenderer | null = null;
    let scene: THREE.Scene | null = null;
    let camera: THREE.PerspectiveCamera | null = null;
    let planetGroup: THREE.Group | null = null;
    let dotMat: THREE.ShaderMaterial | null = null;
    let coreGeo: THREE.SphereGeometry | null = null;
    let coreMat: THREE.MeshStandardMaterial | null = null;
    let dotGeo: THREE.BufferGeometry | null = null;
    let rimGeo: THREE.SphereGeometry | null = null;
    let rimMat: THREE.ShaderMaterial | null = null;
    let limbGeo: THREE.BufferGeometry | null = null;
    let limbMat: THREE.LineBasicMaterial | null = null;
    let eqGeo: THREE.BufferGeometry | null = null;
    let eqMat: THREE.LineBasicMaterial | null = null;
    let contextLost = false;

    try {
      const width = stage.clientWidth || 640;
      const height = stage.clientHeight || 400;
      const vw = window.innerWidth || width;
      const dprCap = vw < 640 ? 1.5 : 2;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, dprCap);

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);

      const aspect = width / height;
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(36, aspect, 0.1, 100);
      camera.position.z = vw < 640 ? 5.65 : aspect < 1.4 ? 5.45 : 4.65;

      scene.add(new THREE.AmbientLight('#1C1B1A', 0.85));
      const keyLight = new THREE.DirectionalLight('#F1ECE3', 0.55);
      keyLight.position.set(-2.4, 2.6, 2.8);
      scene.add(keyLight);

      planetGroup = new THREE.Group();
      planetGroup.rotation.z = 0.22;
      scene.add(planetGroup);

      coreGeo = new THREE.SphereGeometry(0.992, 48, 48);
      coreMat = new THREE.MeshStandardMaterial({
        color: '#0C0C0E',
        roughness: 0.96,
        metalness: 0.04,
      });
      planetGroup.add(new THREE.Mesh(coreGeo, coreMat));

      const pointCount = vw >= 1024 ? 2200 : vw >= 640 ? 1450 : 900;
      const positions = new Float32Array(pointCount * 3);
      const colors = new Float32Array(pointCount * 3);
      const sizes = new Float32Array(pointCount);
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));
      const sphereRadius = 1.008;

      const alabaster = new THREE.Color('#F1ECE3');
      const amber = new THREE.Color('#E9C17A');

      for (let i = 0; i < pointCount; i++) {
        const py = 1 - (i / (pointCount - 1)) * 2;
        const pr = Math.sqrt(1 - py * py);
        const theta = goldenAngle * i;
        positions[i * 3] = Math.cos(theta) * pr * sphereRadius;
        positions[i * 3 + 1] = py * sphereRadius;
        positions[i * 3 + 2] = Math.sin(theta) * pr * sphereRadius;

        const isAccent = Math.abs(py) < 0.055 && i % 9 === 0;
        const col = isAccent ? amber : alabaster;
        colors[i * 3] = col.r;
        colors[i * 3 + 1] = col.g;
        colors[i * 3 + 2] = col.b;
        sizes[i] = isAccent ? 2.5 : 1.95;
      }

      dotGeo = new THREE.BufferGeometry();
      dotGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      dotGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      dotGeo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));

      dotMat = new THREE.ShaderMaterial({
        uniforms: {
          uPixelRatio: { value: pixelRatio },
          uLightDir: { value: new THREE.Vector3(-0.55, 0.58, 0.62).normalize() },
        },
        vertexShader: [
          'attribute float aSize;',
          'varying vec3 vColor;',
          'varying float vShade;',
          'uniform float uPixelRatio;',
          'uniform vec3 uLightDir;',
          'void main() {',
          '  vColor = color;',
          '  vec3 worldNormal = normalize((modelMatrix * vec4(position, 0.0)).xyz);',
          '  float diff = max(dot(worldNormal, uLightDir), 0.0);',
          '  float horizon = smoothstep(-0.15, 0.45, worldNormal.z);',
          '  vShade = clamp((0.14 + diff * 0.82) * horizon, 0.05, 0.92);',
          '  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);',
          '  gl_PointSize = clamp(aSize * uPixelRatio * (4.3 / -mvPosition.z), 1.4, 5.5);',
          '  gl_Position = projectionMatrix * mvPosition;',
          '}',
        ].join('\n'),
        fragmentShader: [
          'varying vec3 vColor;',
          'varying float vShade;',
          'void main() {',
          '  float d = length(gl_PointCoord - vec2(0.5));',
          '  if (d > 0.5) discard;',
          '  float edge = 1.0 - smoothstep(0.28, 0.5, d);',
          '  gl_FragColor = vec4(vColor, vShade * edge);',
          '}',
        ].join('\n'),
        transparent: true,
        depthTest: true,
        depthWrite: false,
        vertexColors: true,
      });
      planetGroup.add(new THREE.Points(dotGeo, dotMat));

      rimGeo = new THREE.SphereGeometry(1.032, 48, 48);
      rimMat = new THREE.ShaderMaterial({
        uniforms: {
          uLightDir: { value: new THREE.Vector3(-0.55, 0.58, 0.62).normalize() },
          uRimColor: { value: new THREE.Color('#D7A077') },
        },
        vertexShader: [
          'varying vec3 vNormalWorld;',
          'varying vec3 vViewDir;',
          'void main() {',
          '  vec4 worldPos = modelMatrix * vec4(position, 1.0);',
          '  vNormalWorld = normalize((modelMatrix * vec4(normal, 0.0)).xyz);',
          '  vViewDir = normalize(cameraPosition - worldPos.xyz);',
          '  gl_Position = projectionMatrix * viewMatrix * worldPos;',
          '}',
        ].join('\n'),
        fragmentShader: [
          'varying vec3 vNormalWorld;',
          'varying vec3 vViewDir;',
          'uniform vec3 uLightDir;',
          'uniform vec3 uRimColor;',
          'void main() {',
          '  float ndotv = clamp(dot(vNormalWorld, vViewDir), 0.0, 1.0);',
          '  float fresnel = pow(1.0 - ndotv, 4.0);',
          '  float lightBias = 0.35 + 0.65 * max(dot(vNormalWorld, uLightDir), 0.0);',
          '  gl_FragColor = vec4(uRimColor, fresnel * lightBias * 0.16);',
          '}',
        ].join('\n'),
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
      });
      scene.add(new THREE.Mesh(rimGeo, rimMat));

      const ringSegs = 96;
      const limbPts: THREE.Vector3[] = [];
      const eqPts: THREE.Vector3[] = [];
      for (let l = 0; l < ringSegs; l++) {
        const la = (l / ringSegs) * Math.PI * 2;
        limbPts.push(new THREE.Vector3(Math.cos(la) * 1.028, Math.sin(la) * 1.028, 0));
        eqPts.push(new THREE.Vector3(Math.cos(la) * 1.022, 0, Math.sin(la) * 1.022));
      }
      limbGeo = new THREE.BufferGeometry().setFromPoints(limbPts);
      limbMat = new THREE.LineBasicMaterial({ color: '#F1ECE3', transparent: true, opacity: 0.09 });
      scene.add(new THREE.LineLoop(limbGeo, limbMat));

      eqGeo = new THREE.BufferGeometry().setFromPoints(eqPts);
      eqMat = new THREE.LineBasicMaterial({ color: '#E9C17A', transparent: true, opacity: 0.15 });
      planetGroup.add(new THREE.LineLoop(eqGeo, eqMat));
    } catch {
      renderer = null;
      render2DFallback();
    }

    const renderPlanetFrame = () => {
      if (!renderer || !scene || !camera || !planetGroup || contextLost) return;
      planetGroup.rotation.y = currentRotY + parallaxX;
      planetGroup.rotation.x = currentRotX + parallaxY;
      renderer.render(scene, camera);
    };

    const updatePlanet = (dt: number) => {
      if (!renderer || contextLost) return;
      if (!prefersReducedMotion && !(isDragging && dragTarget === 'planet')) {
        targetRotY += 0.075 * dt;
      }
      const ease = 1 - Math.exp(-6.5 * dt);
      currentRotY += (targetRotY - currentRotY) * ease;
      currentRotX += (targetRotX - currentRotX) * ease;
      parallaxX += (targetParallaxX - parallaxX) * ease;
      parallaxY += (targetParallaxY - parallaxY) * ease;
      renderPlanetFrame();
    };

    const updateOrbits = (dt: number) => {
      const ease = dt > 0 ? 1 - Math.exp(-6.5 * dt) : 1;
      outerDragYaw += (outerDragTargetYaw - outerDragYaw) * ease;
      outerDragPitch += (outerDragTargetPitch - outerDragPitch) * ease;
      outerDragRot += (outerDragTargetRot - outerDragRot) * ease;
      innerDragYaw += (innerDragTargetYaw - innerDragYaw) * ease;
      innerDragPitch += (innerDragTargetPitch - innerDragPitch) * ease;
      innerDragRot += (innerDragTargetRot - innerDragRot) * ease;

      const outerRy = Math.max(24, Math.min(185, 88 + outerDragPitch * 110));
      const innerRy = Math.max(18, Math.min(140, 64 + innerDragPitch * 82));
      const outerRotDeg = outerDragRot;
      const innerRotDeg = innerDragRot;

      currentOuterRy = outerRy;
      currentInnerRy = innerRy;
      currentOuterRotDeg = outerRotDeg;
      currentInnerRotDeg = innerRotDeg;

      const outerTransform = `rotate(${outerRotDeg.toFixed(2)} 320 200)`;
      const innerTransform = `rotate(${innerRotDeg.toFixed(2)} 320 200)`;

      orbitOuterFrontRef.current?.setAttribute('ry', outerRy.toFixed(2));
      orbitOuterFrontRef.current?.setAttribute('transform', outerTransform);
      orbitOuterBackRef.current?.setAttribute('ry', outerRy.toFixed(2));
      orbitOuterBackRef.current?.setAttribute('transform', outerTransform);
      clipOuterRectRef.current?.setAttribute('transform', outerTransform);

      orbitInnerFrontRef.current?.setAttribute('ry', innerRy.toFixed(2));
      orbitInnerFrontRef.current?.setAttribute('transform', innerTransform);
      orbitInnerBackRef.current?.setAttribute('ry', innerRy.toFixed(2));
      orbitInnerBackRef.current?.setAttribute('transform', innerTransform);
      clipInnerRectRef.current?.setAttribute('transform', innerTransform);

      for (const [key, node] of Object.entries(nodeRefs.current)) {
        const state = planetState[key];
        if (!node || !state) continue;

        const isOuter = state.orbit === 'outer';
        const cfg = orbitCfg[state.orbit];
        const nodeBeingDragged = isDragging && dragTarget === 'node' && dragNodeKey === key;

        if (!orbitsPaused && dt > 0 && !nodeBeingDragged && !(isDragging && dragTarget === state.orbit)) {
          state.angle += state.speed * dt;
        }

        const effectiveAngle = state.angle + (isOuter ? outerDragYaw : innerDragYaw);
        const effectiveRy = isOuter ? outerRy : innerRy;
        const effectiveRot = ((isOuter ? outerRotDeg : innerRotDeg) * Math.PI) / 180;
        const cosR = Math.cos(effectiveRot);
        const sinR = Math.sin(effectiveRot);
        const sinA = Math.sin(effectiveAngle);
        const ex = cfg.rx * Math.cos(effectiveAngle);
        const ey = effectiveRy * sinA;
        const x = cfg.cx + ex * cosR - ey * sinR;
        const y = cfg.cy + ex * sinR + ey * cosR;

        node.setAttribute('transform', `translate(${x.toFixed(2)}, ${y.toFixed(2)})`);
        const isActive = activeIdRef.current === key;
        const isBehind = sinA < -0.15 && Math.abs(x - cfg.cx) < 120;
        node.style.opacity = isBehind && !isActive ? '0.58' : '1';

        const label = node.querySelector('text');
        if (label) {
          const isUpper = y < cfg.cy;
          const anchor = x < 92 ? 'start' : x > 548 ? 'end' : 'middle';
          const lx = x < 92 ? 8 : x > 548 ? -8 : 0;
          label.setAttribute('x', String(lx));
          label.setAttribute('text-anchor', anchor);
          label.setAttribute('y', isUpper ? (isActive ? '-26' : '-20') : isActive ? '28' : '24');
          const rearHidden = isBehind && !isActive && Math.abs(x - cfg.cx) < 135;
          label.style.opacity = rearHidden ? '0' : isBehind && !isActive ? '0.62' : '1';
          label.style.transition = 'opacity 180ms ease-out';
        }
      }
    };

    const detectDragTarget = (e: PointerEvent): 'planet' | 'outer' | 'inner' | 'node' => {
      const targetEl = e.target as Element | null;
      const nodeEl = targetEl?.closest?.('.orbit-node');
      if (nodeEl) {
        const keyAttr = nodeEl.getAttribute('data-world');
        if (keyAttr) {
          dragNodeKey = keyAttr;
          return 'node';
        }
      }
      dragNodeKey = null;

      const pt = toStageCoords(stage, e.clientX, e.clientY);
      const dx = pt.x - 320;
      const dy = pt.y - 200;
      if (Math.hypot(dx, dy) < 86) return 'planet';

      const ellipseDist = (rx: number, ry: number, rotDeg: number) => {
        const loc = toLocalEllipse(pt.x, pt.y, rotDeg);
        return Math.abs(Math.sqrt((loc.lx / rx) ** 2 + (loc.ly / ry) ** 2) - 1);
      };

      const dInner = ellipseDist(168, currentInnerRy, currentInnerRotDeg);
      const dOuter = ellipseDist(236, currentOuterRy, currentOuterRotDeg);
      if (dInner < 0.28 && dInner <= dOuter) return 'inner';
      if (dOuter < 0.28) return 'outer';
      return 'planet';
    };

    let pointerCaptured = false;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      isDragging = true;
      dragMoved = false;
      pointerCaptured = false;
      totalDragDist = 0;
      dragTarget = detectDragTarget(e);
      activePointerId = e.pointerId;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (isDragging && e.pointerId === activePointerId) {
        const dx = e.clientX - prevPointerX;
        const dy = e.clientY - prevPointerY;
        totalDragDist += Math.hypot(dx, dy);
        if (totalDragDist > 5) {
          dragMoved = true;
          if (!pointerCaptured) {
            pointerCaptured = true;
            try {
              stage.setPointerCapture(e.pointerId);
            } catch {
              // Ignore unsupported capture
            }
          }
        }
        if (!dragMoved) return;

        if (dragTarget === 'node' && dragNodeKey && planetState[dragNodeKey]) {
          const state = planetState[dragNodeKey];
          const pt = toStageCoords(stage, e.clientX, e.clientY);
          const locOuter = toLocalEllipse(pt.x, pt.y, currentOuterRotDeg);
          const locInner = toLocalEllipse(pt.x, pt.y, currentInnerRotDeg);
          const rNormOuter = Math.hypot(locOuter.lx / 236, locOuter.ly / Math.max(20, currentOuterRy));
          const rNormInner = Math.hypot(locInner.lx / 168, locInner.ly / Math.max(20, currentInnerRy));

          if (state.orbit === 'outer' && rNormOuter < 0.78) {
            state.orbit = 'inner';
            if (activeIdRef.current === dragNodeKey) onSelectRef.current(dragNodeKey);
          } else if (state.orbit === 'inner' && rNormInner > 1.26) {
            state.orbit = 'outer';
            if (activeIdRef.current === dragNodeKey) onSelectRef.current(dragNodeKey);
          }

          const isOuterNode = state.orbit === 'outer';
          const loc = isOuterNode ? locOuter : locInner;
          const rx = isOuterNode ? 236 : 168;
          const ry = Math.max(20, isOuterNode ? currentOuterRy : currentInnerRy);
          const yaw = isOuterNode ? outerDragYaw : innerDragYaw;
          state.angle = Math.atan2(loc.ly / ry, loc.lx / rx) - yaw;
          updateOrbits(0);
        } else if (dragTarget === 'outer' || dragTarget === 'inner') {
          const prevPt = toStageCoords(stage, prevPointerX, prevPointerY);
          const currPt = toStageCoords(stage, e.clientX, e.clientY);
          const prevA = Math.atan2(prevPt.y - 200, prevPt.x - 320);
          const currA = Math.atan2(currPt.y - 200, currPt.x - 320);
          let dTheta = currA - prevA;
          if (dTheta > Math.PI) dTheta -= Math.PI * 2;
          if (dTheta < -Math.PI) dTheta += Math.PI * 2;

          if (dragTarget === 'outer') {
            outerDragTargetRot += dTheta * (180 / Math.PI);
            outerDragTargetYaw += dx * 0.006;
            outerDragTargetPitch = Math.max(-0.58, Math.min(0.85, outerDragTargetPitch + dy * 0.0045));
          } else {
            innerDragTargetRot += dTheta * (180 / Math.PI);
            innerDragTargetYaw += dx * 0.008;
            innerDragTargetPitch = Math.max(-0.58, Math.min(0.85, innerDragTargetPitch + dy * 0.0045));
          }
          if (prefersReducedMotion) updateOrbits(0);
        } else {
          targetRotY += dx * 0.0085;
          targetRotX = Math.max(-1.1, Math.min(1.1, targetRotX + dy * 0.0065));
          if (prefersReducedMotion) {
            currentRotY = targetRotY;
            currentRotX = targetRotX;
            renderPlanetFrame();
          }
        }

        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
      } else if (!isDragging && e.pointerType === 'mouse') {
        const rect = stage.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetParallaxX = nx * 0.06;
        targetParallaxY = ny * 0.04;
      }
    };

    const onPointerLeave = () => {
      targetParallaxX = 0;
      targetParallaxY = 0;
    };

    const endDrag = (e: PointerEvent) => {
      if (e.pointerId === activePointerId) {
        isDragging = false;
        dragTarget = null;
        dragNodeKey = null;
        if (pointerCaptured) {
          pointerCaptured = false;
          try {
            stage.releasePointerCapture(e.pointerId);
          } catch {
            // Ignore
          }
        }
        activePointerId = null;
        setTimeout(() => {
          dragMoved = false;
          totalDragDist = 0;
        }, 50);
      }
    };

    const onClickCapture = (e: globalThis.MouseEvent) => {
      if (dragMoved) {
        e.stopPropagation();
        e.preventDefault();
      }
    };

    const tickCelestial = (now: number) => {
      if (!inViewport || !tabVisible || prefersReducedMotion) {
        rafId = null;
        lastTime = null;
        return;
      }
      const dt = lastTime !== null ? Math.min(0.05, (now - lastTime) / 1000) : 0.016;
      lastTime = now;
      updatePlanet(dt);
      updateOrbits(dt);
      rafId = window.requestAnimationFrame(tickCelestial);
    };

    const syncScheduler = () => {
      if (prefersReducedMotion) return;
      if (inViewport && tabVisible && rafId === null) {
        lastTime = null;
        rafId = window.requestAnimationFrame(tickCelestial);
      } else if ((!inViewport || !tabVisible) && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = null;
      }
    };

    const handleResize = () => {
      if (!renderer || !camera || !dotMat || contextLost) {
        if (!renderer) render2DFallback();
        return;
      }
      const w = stage.clientWidth || 640;
      const h = stage.clientHeight || 400;
      const vw = window.innerWidth || w;
      const nextPr = Math.min(window.devicePixelRatio || 1, vw < 640 ? 1.5 : 2);
      const nextAspect = w / h;
      dotMat.uniforms.uPixelRatio.value = nextPr;
      renderer.setPixelRatio(nextPr);
      camera.aspect = nextAspect;
      camera.position.z = vw < 640 ? 5.65 : nextAspect < 1.4 ? 5.45 : 4.65;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      renderPlanetFrame();
    };

    const onLost = (e: Event) => {
      e.preventDefault();
      contextLost = true;
      render2DFallback();
    };
    const onRestored = () => {
      contextLost = false;
      renderPlanetFrame();
    };

    stage.addEventListener('pointerdown', onPointerDown);
    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);
    stage.addEventListener('pointerup', endDrag);
    stage.addEventListener('pointercancel', endDrag);
    stage.addEventListener('click', onClickCapture, true);
    canvas.addEventListener('webglcontextlost', onLost, false);
    canvas.addEventListener('webglcontextrestored', onRestored, false);

    const orbitNodesGroup = stage.querySelector('#orbit-nodes');
    const onEnterOrbits = () => {
      orbitsPaused = true;
    };
    const onLeaveOrbits = () => {
      orbitsPaused = false;
    };
    orbitNodesGroup?.addEventListener('mouseenter', onEnterOrbits);
    orbitNodesGroup?.addEventListener('mouseleave', onLeaveOrbits);
    orbitNodesGroup?.addEventListener('focusin', onEnterOrbits);
    orbitNodesGroup?.addEventListener('focusout', onLeaveOrbits);

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(handleResize);
      ro.observe(stage);
    }

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            inViewport = entry.isIntersecting;
            syncScheduler();
          }
        },
        { threshold: 0.05 }
      );
      io.observe(stage);
    }

    const onVisChange = () => {
      tabVisible = !document.hidden;
      syncScheduler();
    };
    document.addEventListener('visibilitychange', onVisChange);

    renderPlanetFrame();
    updateOrbits(0);
    if (!prefersReducedMotion) syncScheduler();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      stage.removeEventListener('pointerdown', onPointerDown);
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      stage.removeEventListener('pointerup', endDrag);
      stage.removeEventListener('pointercancel', endDrag);
      stage.removeEventListener('click', onClickCapture, true);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      orbitNodesGroup?.removeEventListener('mouseenter', onEnterOrbits);
      orbitNodesGroup?.removeEventListener('mouseleave', onLeaveOrbits);
      orbitNodesGroup?.removeEventListener('focusin', onEnterOrbits);
      orbitNodesGroup?.removeEventListener('focusout', onLeaveOrbits);
      ro?.disconnect();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      coreGeo?.dispose();
      coreMat?.dispose();
      dotGeo?.dispose();
      dotMat?.dispose();
      rimGeo?.dispose();
      rimMat?.dispose();
      limbGeo?.dispose();
      limbMat?.dispose();
      eqGeo?.dispose();
      eqMat?.dispose();
      renderer?.dispose();
    };
  }, []);

  const handleScrollExplore = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    scrollToSection('journey');
  };

  const isOuterActive = activeProject.orbitShell === 'outer';

  return (
    <section
      id="top"
      className="max-w-[1440px] 2xl:max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-12 pt-gutter-md sm:pt-gutter-xl pb-gutter-lg sm:pb-gutter-xl"
      aria-label="Central Engineering Universe"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center py-gutter-sm sm:py-gutter-lg lg:py-gutter-xl">
        {/* Identity Column */}
        <div className="lg:col-span-5 flex flex-col items-start gap-gutter-md sm:gap-gutter-lg">
          <div className="flex items-center gap-gutter-md">
            <span className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
              {PROFILE.roleLine}
            </span>
            <span className="hidden sm:inline-block w-12 h-px bg-outline-variant" aria-hidden="true" />
          </div>

          <div className="flex flex-col gap-gutter-sm sm:gap-gutter-md">
            <h1 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.96] tracking-[-0.02em] text-on-surface text-balance">
              {PROFILE.name}
            </h1>
            <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant max-w-prose text-pretty">
              {PROFILE.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-lg sm:gap-gutter-xl pt-1 sm:pt-gutter-sm">
            <a
              href="#journey"
              onClick={handleScrollExplore}
              className="inline-flex items-center gap-gutter-sm min-h-[44px] border-b border-on-surface/50 pb-gutter-xs text-on-surface font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary"
            >
              <span>EXPLORE WORK &darr;</span>
            </a>

            <a
              href={PROFILE.resumeUrl}
              download={PROFILE.resumeFileName}
              className="inline-flex items-center gap-gutter-xs min-h-[44px] pb-gutter-xs text-on-surface-variant font-label text-label-lg uppercase tracking-widest transition-colors duration-state-change ease-state-change hover:text-primary"
            >
              <span>RESUME PDF &#8599;</span>
            </a>
          </div>
        </div>

        {/* Interactive Orbital Universe Column */}
        <div className="lg:col-span-7 flex flex-col gap-gutter-md min-w-0">
          <div
            ref={stageRef}
            id="universe-stage"
            style={{ touchAction: 'pan-y' }}
            className="relative w-full max-w-[660px] xl:max-w-[740px] mx-auto aspect-[4/3] sm:aspect-[16/10] min-h-[245px] sm:min-h-[340px] flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none"
          >
            {/* Subtle Midnight Sunset Halo Behind Planet */}
            <div
              className="absolute inset-0 z-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle at 54% 46%, rgba(182, 109, 82, 0.11), rgba(215, 160, 119, 0.03) 42%, transparent 68%)',
              }}
              aria-hidden="true"
            />

            {/* Back Orbital Layer (Behind 3D Planet) */}
            <svg
              viewBox="0 0 640 400"
              className="absolute inset-0 z-0 w-full h-full pointer-events-none"
              aria-hidden="true"
            >
              <line
                x1="364"
                y1="34"
                x2="276"
                y2="366"
                stroke="rgba(241,236,227,0.08)"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle
                cx="320"
                cy="200"
                r="154"
                fill="none"
                stroke="rgba(241,236,227,0.06)"
                strokeWidth="1"
                strokeDasharray="2 5"
              />
              <ellipse
                ref={orbitOuterBackRef}
                id="orbit-outer-back"
                className="orbit-path"
                cx="320"
                cy="200"
                rx="236"
                ry="88"
                transform="rotate(-11 320 200)"
                fill="none"
                stroke={isOuterActive ? 'rgba(233,193,122,0.22)' : 'rgba(241,236,227,0.09)'}
                strokeWidth={isOuterActive ? '1' : '0.9'}
              />
              <ellipse
                ref={orbitInnerBackRef}
                id="orbit-inner-back"
                className="orbit-path"
                cx="320"
                cy="200"
                rx="168"
                ry="64"
                transform="rotate(14 320 200)"
                fill="none"
                stroke={!isOuterActive ? 'rgba(233,193,122,0.22)' : 'rgba(241,236,227,0.09)'}
                strokeWidth={!isOuterActive ? '1' : '0.9'}
              />
            </svg>

            {/* 3D Three.js Celestial Sphere Canvas (Middle Depth Layer) */}
            <canvas
              ref={canvasRef}
              id="universe-sphere"
              className="absolute inset-0 z-10 w-full h-full pointer-events-none"
              aria-hidden="true"
            />

            {/* Front Orbital Arcs & Interactive World Nodes */}
            <svg
              viewBox="0 0 640 400"
              className="relative z-20 w-full h-full"
              role="img"
              aria-label="Interactive orbital map of Sidharth T.'s projects"
            >
              <defs>
                <clipPath id="clip-outer-front">
                  <rect
                    ref={clipOuterRectRef}
                    x="0"
                    y="200"
                    width="640"
                    height="220"
                    transform="rotate(-11 320 200)"
                  />
                </clipPath>
                <clipPath id="clip-inner-front">
                  <rect
                    ref={clipInnerRectRef}
                    x="0"
                    y="200"
                    width="640"
                    height="220"
                    transform="rotate(14 320 200)"
                  />
                </clipPath>
              </defs>

              <ellipse
                ref={orbitOuterFrontRef}
                id="orbit-outer"
                className="orbit-path"
                cx="320"
                cy="200"
                rx="236"
                ry="88"
                transform="rotate(-11 320 200)"
                clipPath="url(#clip-outer-front)"
                fill="none"
                stroke={isOuterActive ? 'rgba(233,193,122,0.42)' : 'rgba(241,236,227,0.18)'}
                strokeWidth={isOuterActive ? '1.2' : '1'}
              />
              <ellipse
                ref={orbitInnerFrontRef}
                id="orbit-inner"
                className="orbit-path"
                cx="320"
                cy="200"
                rx="168"
                ry="64"
                transform="rotate(14 320 200)"
                clipPath="url(#clip-inner-front)"
                fill="none"
                stroke={!isOuterActive ? 'rgba(233,193,122,0.42)' : 'rgba(241,236,227,0.18)'}
                strokeWidth={!isOuterActive ? '1.2' : '1'}
              />

              <g id="orbit-nodes">
                {FEATURED_PROJECTS.map((project) => {
                  const isActive = activeProjectId === project.id;
                  const labelText = ORBIT_LABELS[project.id] ?? project.title.toUpperCase();
                  return (
                    <g
                      key={project.id}
                      ref={(el) => {
                        nodeRefs.current[project.id] = el;
                      }}
                      className="orbit-node cursor-pointer outline-none focus:outline-none focus-visible:outline-none"
                      data-world={project.id}
                      data-orbit={project.orbitShell}
                      tabIndex={0}
                      role="button"
                      aria-label={`Select ${project.title} project`}
                      onClick={() => {
                        const wasActive = activeProjectId === project.id;
                        onSelectProjectId(project.id);
                        if (wasActive) onInspectProject(project.id);
                      }}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          const wasActive = activeProjectId === project.id;
                          onSelectProjectId(project.id);
                          if (wasActive) onInspectProject(project.id);
                        }
                      }}
                    >
                      <circle cx="0" cy="0" r="24" fill="transparent" />
                      <circle
                        className="node-outer"
                        r={isActive ? 20 : 18}
                        fill="none"
                        stroke="#E9C17A"
                        strokeWidth="1"
                        strokeOpacity={isActive ? 0.32 : 0}
                        strokeDasharray="2 3"
                      />
                      <circle
                        className="node-halo"
                        r={isActive ? 13 : 12}
                        fill="none"
                        stroke="#E9C17A"
                        strokeWidth="1.25"
                        strokeOpacity={isActive ? 0.9 : 0}
                      />
                      <circle
                        className="node-core"
                        r={isActive ? 5.5 : 4}
                        fill={isActive ? '#E9C17A' : '#F1ECE3'}
                      />
                      <text
                        className="hidden sm:block"
                        x="0"
                        y={isActive ? '-26' : '-20'}
                        textAnchor="middle"
                        fill={isActive ? '#F1ECE3' : '#A29C93'}
                        fillOpacity={isActive ? 1 : 0.92}
                        stroke="#0A0A0C"
                        strokeWidth="3.5"
                        paintOrder="stroke"
                        fontFamily="Spline Sans Mono, monospace"
                        fontSize={isActive ? '11.5' : '11'}
                        fontWeight={isActive ? '500' : '400'}
                        letterSpacing={isActive ? '1.8' : '1.5'}
                      >
                        {labelText}
                      </text>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Mobile Orbit Project Selector (Full 2x3 Grid, 40px+ Touch Targets) */}
          <div
            className="grid grid-cols-2 sm:hidden gap-2"
            role="group"
            aria-label="Select orbiting project"
          >
            {FEATURED_PROJECTS.map((project) => {
              const isActive = activeProjectId === project.id;
              return (
                <button
                  key={`mob-${project.id}`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => {
                    const wasActive = activeProjectId === project.id;
                    onSelectProjectId(project.id);
                    if (wasActive) onInspectProject(project.id);
                  }}
                  className={`min-h-[40px] border px-2.5 py-2 text-left font-label text-[11px] uppercase tracking-[0.08em] truncate transition-colors duration-state-change ${
                    isActive
                      ? 'border-primary bg-surface-container text-primary'
                      : 'border-outline-variant bg-surface text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {project.number} {project.title === 'Attendance Tracker' ? 'Attendance' : project.title}
                </button>
              );
            })}
          </div>

          {/* Active Signal Telemetry Strip (Never Truncates Active Name) */}
          <div className="border-t border-outline-variant pt-gutter-sm sm:pt-gutter-md flex items-center justify-between gap-3">
            <div className="flex items-center gap-x-2 sm:gap-x-gutter-sm min-w-0 flex-nowrap">
              <span className="w-2 h-2 rounded-full bg-primary shrink-0" aria-hidden="true" />
              <span
                id="hero-signal-index"
                className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant tabular-nums shrink-0"
              >
                <span className="hidden sm:inline">SIGNAL / </span>
                {activeProject.number}
              </span>
              <span
                id="hero-signal-name"
                className="font-title text-sm sm:text-title-md text-on-surface shrink-0 whitespace-nowrap"
              >
                {activeProject.title}
              </span>
              <span
                id="hero-signal-status"
                className="hidden sm:inline font-label text-label-sm uppercase tracking-widest text-primary shrink-0 whitespace-nowrap"
              >
                {activeProject.statusLabel}
              </span>
              <span
                id="hero-signal-tech"
                className="hidden 2xl:inline font-label text-label-sm uppercase tracking-widest text-on-surface-variant truncate min-w-0"
              >
                {activeProject.techShort}
              </span>
            </div>

            <button
              type="button"
              id="hero-inspect-btn"
              onClick={() => onInspectProject(activeProject.id)}
              className="inline-flex items-center gap-gutter-xs border-b border-on-surface/40 pb-0.5 sm:pb-gutter-xs font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>INSPECT &#8599;</span>
            </button>
          </div>
        </div>
      </div>

      {/* Hero Bottom Coordinate Bar */}
      <div className="border-t border-outline-variant pt-gutter-md sm:pt-gutter-lg mt-gutter-md sm:mt-gutter-lg flex items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md">
          <span className="w-0.5 h-3.5 bg-primary" aria-hidden="true" />
          <span className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
            SCROLL TO EXPLORE
          </span>
          <span className="hidden sm:inline-block w-16 h-px bg-outline-variant" aria-hidden="true" />
        </div>
        <span className="font-label text-[11px] sm:text-label-md uppercase tracking-widest text-on-surface-variant">
          {PROFILE.regionUpper}
        </span>
      </div>
    </section>
  );
}
