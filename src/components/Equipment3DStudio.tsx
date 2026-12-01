import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ChevronUp, RotateCw } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);
import {
  afterDraw,
  createBrushedMetalTexture,
  createContactShadowTexture,
  createKnurlTexture,
  createPlateFaceTexture,
  createTreadmillBeltTexture,
  isRendererSoftwareGL,
} from '../three/webglUtils';
import {
  buildBarbellGroup,
  buildBenchGroup,
  buildDumbbellPairGroup,
  buildPlateStackGroup,
  buildTreadmillGroup,
  createGymMaterialPalette,
} from '../three/equipmentModels';

type EquipmentKey = 'all' | 'barbell' | 'dumbbells' | 'bench' | 'treadmill' | 'plates';

interface EquipmentPreset {
  key: EquipmentKey;
  label: string;
  cameraPos: [number, number, number];
  target: [number, number, number];
}

const EQUIPMENT_PRESETS: EquipmentPreset[] = [
  {
    key: 'all',
    label: 'All Equipment',
    cameraPos: [0, 3.2, 6.8],
    target: [0, 0.55, 0],
  },
  {
    key: 'barbell',
    label: 'Barbell',
    cameraPos: [-2.1, 2.0, 4.4],
    target: [-2.2, 0.56, -0.7],
  },
  {
    key: 'dumbbells',
    label: 'Dumbbells',
    cameraPos: [-0.6, 1.45, 3.4],
    target: [-0.7, 0.2, 1.3],
  },
  {
    key: 'bench',
    label: 'Bench',
    cameraPos: [1.6, 1.8, 3.8],
    target: [0.25, 0.5, -0.4],
  },
  {
    key: 'treadmill',
    label: 'Treadmill',
    cameraPos: [3.9, 2.2, 3.6],
    target: [2.35, 0.75, -0.4],
  },
  {
    key: 'plates',
    label: 'Weight Plates',
    cameraPos: [2.2, 1.4, 3.1],
    target: [1.35, 0.25, 1.35],
  },
];

export function Equipment3DStudio() {
  const sectionRef = useRef<HTMLElement>(null);
  const presetLabelRef = useRef<HTMLParagraphElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<EquipmentKey>('all');
  const [autoRotate, setAutoRotate] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [contextLost, setContextLost] = useState(false);

  const presetRef = useRef<EquipmentPreset>(EQUIPMENT_PRESETS[0]);
  const autoRotateRef = useRef(true);
  const triggerCameraLerpRef = useRef<(() => void) | null>(null);
  const wakeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.studio-reveal',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !presetLabelRef.current) return;

    gsap.fromTo(
      presetLabelRef.current,
      { y: 8, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out', clearProps: 'transform,opacity' }
    );
  }, [activePreset]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
    if (autoRotate) wakeLoopRef.current?.();
  }, [autoRotate]);

  const handleSelectPreset = (preset: EquipmentPreset) => {
    setActivePreset(preset.key);
    presetRef.current = preset;
    triggerCameraLerpRef.current?.();
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameId = 0;
    const timerIds = new Set<number>();
    const registerTimer = (id: number) => timerIds.add(id);

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || 440;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setContextLost(true);
      return;
    }

    const isSoftwareGl = isRendererSoftwareGL(renderer);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = false;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const onContextRestored = () => setContextLost(false);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0b0b);
    scene.fog = new THREE.FogExp2(0x0b0b0b, 0.045);

    const getScaledCamPos = (p: EquipmentPreset, w: number, h: number) => {
      const aspect = Math.max(w / Math.max(h, 1), 0.5);
      const factor = w < 768 ? Math.max(1.2, 1.38 / aspect) : 1.0;
      return new THREE.Vector3(
        p.cameraPos[0] * factor,
        p.cameraPos[1] * (w < 768 ? 1.15 : 1.0),
        p.cameraPos[2] * factor
      );
    };

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.copy(getScaledCamPos(EQUIPMENT_PRESETS[0], width, height));

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const textures = {
      knurlTex: createKnurlTexture(renderer),
      brushedTex: createBrushedMetalTexture(renderer),
      plateFaceTex: createPlateFaceTexture(renderer, '25 KG', 'NAOGAON GOLD'),
      beltTex: createTreadmillBeltTexture(renderer),
    };
    const mats = createGymMaterialPalette(textures);

    const stageFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(7.2, 7.5, 0.14, 36),
      new THREE.MeshStandardMaterial({
        color: 0x151515,
        metalness: 0.25,
        roughness: 0.72,
      })
    );
    stageFloor.position.y = -0.07;
    scene.add(stageFloor);

    const stageRing = new THREE.Mesh(
      new THREE.RingGeometry(4.35, 4.42, 48),
      new THREE.MeshBasicMaterial({
        color: 0xe94b4b,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.65,
      })
    );
    stageRing.rotation.x = -Math.PI / 2;
    stageRing.position.y = 0.005;
    scene.add(stageRing);

    const shadowTex = createContactShadowTexture();
    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.7,
    });
    const addContactShadow = (x: number, z: number, sx: number, sz: number) => {
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), shadowMat);
      plane.rotation.x = -Math.PI / 2;
      plane.position.set(x, 0.012, z);
      scene.add(plane);
    };

    const barbell = buildBarbellGroup(mats);
    barbell.position.set(-2.2, 0, -0.7);
    barbell.rotation.y = 0.22;
    scene.add(barbell);
    addContactShadow(-2.2, -0.7, 3.9, 1.4);

    const dumbbells = buildDumbbellPairGroup(mats);
    dumbbells.position.set(-0.7, 0, 1.3);
    scene.add(dumbbells);
    addContactShadow(-0.7, 1.3, 1.8, 1.2);

    const bench = buildBenchGroup(mats);
    bench.position.set(0.25, 0, -0.4);
    bench.rotation.y = -0.25;
    scene.add(bench);
    addContactShadow(0.25, -0.4, 1.6, 2.5);

    const treadmill = buildTreadmillGroup(mats);
    treadmill.position.set(2.35, 0, -0.4);
    treadmill.rotation.y = -0.35;
    scene.add(treadmill);
    addContactShadow(2.35, -0.4, 1.9, 2.8);

    const plateStack = buildPlateStackGroup(mats);
    plateStack.position.set(1.35, 0, 1.35);
    scene.add(plateStack);
    addContactShadow(1.35, 1.35, 1.4, 1.4);

    // Fast 3-directional lighting rig
    scene.add(new THREE.HemisphereLight(0xcfd8e3, 0x151010, 0.7));

    const keyLight = new THREE.DirectionalLight(0xfff5f5, 2.2);
    keyLight.position.set(4.5, 6.5, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe94b4b, 1.45);
    rimLight.position.set(-4, 4.5, -4);
    scene.add(rimLight);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.minDistance = 2.4;
    controls.maxDistance = 12.5;
    controls.maxPolarAngle = Math.PI / 2 - 0.08;
    controls.minPolarAngle = 0.25;
    controls.target.set(...EQUIPMENT_PRESETS[0].target);
    controls.update();

    let isTransitioning = false;
    let isVisible = false;
    let isTabVisible = !document.hidden;
    let disposed = false;
    let loopActive = false;
    let userDragging = false;
    const desiredCamPos = getScaledCamPos(EQUIPMENT_PRESETS[0], width, height);
    const desiredTarget = new THREE.Vector3(...EQUIPMENT_PRESETS[0].target);

    const clock = new THREE.Clock();

    const needsContinuousLoop = () =>
      !reducedMotion && (autoRotateRef.current || isTransitioning || userDragging);

    const scheduleNext = () => {
      if (disposed || !isVisible || !isTabVisible || !needsContinuousLoop()) {
        loopActive = false;
        return;
      }
      if (isSoftwareGl) {
        afterDraw(renderer, tick, registerTimer);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);

      if (!reducedMotion && needsContinuousLoop()) {
        textures.beltTex.offset.y -= dt * 0.45;
      }

      if (isTransitioning) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, desiredCamPos.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, desiredCamPos.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, desiredCamPos.z, 5, dt);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, desiredTarget.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, desiredTarget.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, desiredTarget.z, 5, dt);

        if (
          camera.position.distanceTo(desiredCamPos) < 0.03 &&
          controls.target.distanceTo(desiredTarget) < 0.02
        ) {
          isTransitioning = false;
        }
      }

      controls.autoRotate = !reducedMotion && !isSoftwareGl && autoRotateRef.current && !isTransitioning;
      controls.autoRotateSpeed = 0.85;
      controls.update();

      renderer.render(scene, camera);
      scheduleNext();
    };

    const startLoop = () => {
      if (disposed || !isVisible || !isTabVisible) return;
      if (!loopActive) {
        clock.getDelta();
        loopActive = true;
        tick();
      }
    };

    wakeLoopRef.current = startLoop;

    const onControlStart = () => {
      isTransitioning = false;
      userDragging = true;
      startLoop();
    };
    const onControlEnd = () => {
      userDragging = false;
      // Render once cleanly on drag end if damping settled
      if (!needsContinuousLoop() && isVisible) {
        renderer.render(scene, camera);
      }
    };
    const onControlChange = () => {
      if (!loopActive && isVisible) {
        renderer.render(scene, camera);
      }
    };

    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);
    controls.addEventListener('change', onControlChange);

    triggerCameraLerpRef.current = () => {
      const p = presetRef.current;
      desiredCamPos.copy(getScaledCamPos(p, width, height));
      desiredTarget.set(...p.target);
      isTransitioning = true;
      startLoop();
    };

    // Initial render
    renderer.render(scene, camera);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
        if (isVisible) {
          startLoop();
        }
      },
      { threshold: 0.02 }
    );
    io.observe(container);

    const onVisChange = () => {
      isTabVisible = !document.hidden;
      if (isTabVisible && isVisible) startLoop();
    };
    document.addEventListener('visibilitychange', onVisChange);

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      width = entry.contentRect.width || window.innerWidth;
      height = entry.contentRect.height || 440;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.render(scene, camera);
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      timerIds.forEach((id) => clearTimeout(id));
      timerIds.clear();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      resizeObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material.dispose();
          }
        }
      });
      shadowTex.dispose();
      Object.values(textures).forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  const currentPreset = EQUIPMENT_PRESETS.find((p) => p.key === activePreset) || EQUIPMENT_PRESETS[0];

  return (
    <section
      id="equipment-3d"
      ref={sectionRef}
      className="relative bg-[#151515] border-t border-white/10 py-16 sm:py-24 lg:py-28 text-[#F5F3EF]"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-8 sm:mb-10">
          <div className="lg:col-span-8">
            <span className="studio-reveal inline-block font-editorial text-xs font-semibold tracking-[0.22em] text-[#E94B4B] uppercase">
              04 · 3D Equipment Studio
            </span>
            <h2 className="studio-reveal mt-3 font-display text-[clamp(2.4rem,5.5vw,4.75rem)] font-bold leading-[0.92] tracking-tight text-[#F5F3EF] uppercase text-balance break-words">
              Explore The <span className="text-[#E94B4B]">Equipment.</span>
            </h2>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <p className="studio-reveal text-sm text-[#999999] leading-relaxed">
              Drag to orbit or select an item below to focus the camera. Conceptual 3D floor equipment preview.
            </p>
          </div>
        </div>

        {/* Full-Width 3D Viewport */}
        <div className="relative h-[400px] sm:h-[520px] lg:h-[600px] w-full overflow-hidden rounded-xl border border-white/12 bg-[#0B0B0B]">
          <div ref={mountRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

          {contextLost && (
            <div className="absolute inset-0 flex items-center justify-center bg-[#0B0B0B] text-[#999999] text-sm">
              3D viewport unavailable on this browser.
            </div>
          )}

          {/* Top Bar inside 3D Viewport */}
          <div className="pointer-events-none absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-4 flex items-center justify-between gap-2">
            <div className="rounded-full bg-white/[0.06] backdrop-blur-md border border-white/12 px-4 py-1.5">
              <p
                ref={presetLabelRef}
                className="font-display text-sm sm:text-base font-bold tracking-wider text-[#F5F3EF] uppercase"
              >
                {currentPreset.label}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              aria-pressed={autoRotate}
              className={`pointer-events-auto inline-flex min-h-[38px] items-center gap-1.5 rounded-full border px-4 py-1.5 font-editorial text-[11px] sm:text-xs font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                autoRotate
                  ? 'border-[#E94B4B] bg-[#0B0B0B]/90 text-[#E94B4B]'
                  : 'border-white/15 bg-[#0B0B0B]/90 text-[#999999] hover:text-[#F5F3EF]'
              }`}
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              {autoRotate ? 'Orbit On' : 'Orbit Off'}
            </button>
          </div>

          {/* Collapsible Bottom Control Dock */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 sm:bottom-4 z-20 flex flex-col items-center px-3">
            <button
              type="button"
              onClick={() => setDockCollapsed((v) => !v)}
              className="pointer-events-auto mb-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-[#0B0B0B]/90 px-3.5 py-1 text-[11px] font-editorial uppercase tracking-wider text-[#F5F3EF]/80 hover:border-[#E94B4B] hover:text-[#E94B4B]"
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  Controls
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  Hide Controls
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="pointer-events-auto flex flex-wrap justify-center max-w-full gap-1 sm:gap-1.5 rounded-2xl border border-white/12 bg-white/[0.06] backdrop-blur-md p-1.5">
                {EQUIPMENT_PRESETS.map((preset) => {
                  const active = preset.key === activePreset;
                  return (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`rounded-xl px-3 sm:px-3.5 py-2 text-[11px] sm:text-xs font-editorial font-semibold uppercase tracking-wider transition-colors whitespace-nowrap ${
                        active
                          ? 'bg-[#E94B4B] text-[#F5F3EF]'
                          : 'text-[#F5F3EF]/75 hover:bg-white/10 hover:text-[#F5F3EF]'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
