import {
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
  ReactNode,
  TouchEvent as ReactTouchEvent,
  useEffect,
  useRef,
  useState,
} from 'react';

export type CurlArm = 'right' | 'left';

export interface HeroMotionControllerProps {
  /** 4-second alternating dumbbell curl video URL (0-2s right arm, 2-4s left arm) */
  videoSrc?: string;
  /** Standing athlete poster / fallback image for instant first paint */
  fallbackImageSrc: string;
  alt: string;
  /** Optional stage wrapper className */
  className?: string;
  /** Optional className applied strictly to the athlete media box */
  athleteClassName?: string;
  /** Optional perimeter edge-blend overlays anchored with the athlete */
  children?: ReactNode;
  /** Multi-layer 3D foreground cards positioned outside the athlete silhouette */
  foregroundCards?: ReactNode;
}

const MAX_QUEUED_REPS = 2;
const CURSOR_MOVE_THRESHOLD_PX = 48;
const CURSOR_TRIGGER_COOLDOWN_MS = 560;

const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

/**
 * Seamless Interactive 3D Hero Stage Controller.
 *
 * - Zero visible box/frame: uses `mix-blend-lighten` + crushed black levels + wide elliptical radial mask
 *   so every edge feathers cleanly into `#0B0B0B`.
 * - Warm red-gold rim spotlight (`rgba(232, 80, 70, 0.14)`) centered behind the athlete torso.
 * - True `perspective(1000px)` multi-layer depth with `rotateX`/`rotateY` strictly capped at ±4deg.
 * - Preserves alternating 2s right/left dumbbell curl playback queue on tap/click/vertical cursor move
 *   and 100% native page scrolling (`touch-action: pan-y`).
 */
export function HeroMotionController({
  videoSrc,
  fallbackImageSrc,
  alt,
  className = '',
  athleteClassName = 'w-full h-full',
  children,
  foregroundCards,
}: HeroMotionControllerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scene3dRef = useRef<HTMLDivElement>(null);
  const backdropGlowRef = useRef<HTMLDivElement>(null);
  const athleteLayerRef = useRef<HTMLDivElement>(null);
  const cardsLayerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeCueArm, setActiveCueArm] = useState<CurlArm | null>(null);
  const [repCount, setRepCount] = useState(0);

  // Playback & queue state
  const nextArmRef = useRef<CurlArm>('right');
  const activeArmRef = useRef<CurlArm | null>(null);
  const queueRef = useRef<CurlArm[]>([]);
  const isPlayingRef = useRef(false);
  const curlEnergyRef = useRef(0);

  // 3D Parallax, touch-drag & gyroscope state
  const targetTiltRef = useRef({ x: 0, y: 0 });
  const currentTiltRef = useRef({ x: 0, y: 0 });
  const gyroOffsetRef = useRef({ x: 0, y: 0 });
  const isVisibleRef = useRef(true);
  const rafRef = useRef<number | null>(null);

  // Cursor vertical rep-trigger tracking
  const lastCursorYRef = useRef<number | null>(null);
  const lastCursorTriggerTimeRef = useRef<number>(0);

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
    activeArmRef.current = null;
    queueRef.current = [];
    isPlayingRef.current = false;
    curlEnergyRef.current = 0;
    nextArmRef.current = 'right';
  }, [videoSrc]);

  // Pre-warm metadata on mobile Safari/Chrome cleanly
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !videoSrc) return;

    if (video.readyState >= 2) {
      video.pause();
      setVideoReady(true);
    }

    const warmDecoder = () => {
      if (video.readyState === 0) {
        try {
          video.load();
        } catch {
          // Ignore preload guards
        }
      }
    };

    window.addEventListener('touchstart', warmDecoder, { passive: true, once: true });
    return () => {
      window.removeEventListener('touchstart', warmDecoder);
    };
  }, [videoSrc]);

  // Track visibility so ambient 3D loop pauses cleanly when hero scrolls off-screen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Optional passive deviceorientation listener for subtle mobile tilt depth
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let baseBeta: number | null = null;
    const onOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      if (baseBeta === null) baseBeta = e.beta;
      const gx = clamp(e.gamma / 28, -1, 1);
      const gy = clamp((e.beta - baseBeta) / 28, -1, 1);
      gyroOffsetRef.current = { x: gx * 0.4, y: gy * 0.35 };
    };

    window.addEventListener('deviceorientation', onOrientation, { passive: true });
    return () => window.removeEventListener('deviceorientation', onOrientation);
  }, []);

  // Unified 60fps 3D stage + curl physics + playback monitor loop
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    let lastTime = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      if (!isVisibleRef.current && !isPlayingRef.current) {
        rafRef.current = window.requestAnimationFrame(loop);
        return;
      }

      // 1. Monitor video segment transitions & compute normalized curl energy (0 -> 1 -> 0)
      let targetCurlEnergy = 0;
      const v = videoRef.current;

      if (v && isPlayingRef.current && activeArmRef.current) {
        const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 4.0;
        const mid = Math.min(2.0, dur * 0.5);
        const end = Math.max(mid + 0.15, dur - 0.045);
        const curArm = activeArmRef.current;

        if (curArm === 'right') {
          const segProgress = clamp(v.currentTime / Math.max(mid, 0.1), 0, 1);
          targetCurlEnergy = Math.sin(segProgress * Math.PI);

          if (v.currentTime >= mid - 0.03) {
            if (queueRef.current.length > 0) {
              const nextQueued = queueRef.current.shift()!;
              if (nextQueued === 'left') {
                activeArmRef.current = 'left';
                setActiveCueArm('left');
                setRepCount((c) => c + 1);
                v.playbackRate = queueRef.current.length > 0 ? 1.16 : 1.0;
              } else {
                startSegment(nextQueued);
              }
            } else {
              v.pause();
              isPlayingRef.current = false;
              activeArmRef.current = null;
              v.playbackRate = 1.0;
              setActiveCueArm(null);
            }
          }
        } else {
          const segLen = Math.max(end - mid, 0.1);
          const segProgress = clamp((v.currentTime - mid) / segLen, 0, 1);
          targetCurlEnergy = Math.sin(segProgress * Math.PI);

          if (v.currentTime >= end || v.ended) {
            if (queueRef.current.length > 0) {
              const nextQueued = queueRef.current.shift()!;
              startSegment(nextQueued);
            } else {
              v.pause();
              isPlayingRef.current = false;
              activeArmRef.current = null;
              v.playbackRate = 1.0;
              setActiveCueArm(null);
            }
          }
        }
      }

      // Smooth spring damping on curl punch & 3D tilt
      const tiltSmooth = 1 - Math.exp(-7.5 * dt);
      const curlSmooth = 1 - Math.exp(-11 * dt);

      curlEnergyRef.current += (targetCurlEnergy - curlEnergyRef.current) * curlSmooth;
      const curlEnergy = curlEnergyRef.current;

      const tSec = now * 0.001;
      const breathX = Math.sin(tSec * 0.9) * 0.1;
      const breathY = Math.cos(tSec * 1.15) * 0.08;
      const breathScale = Math.sin(tSec * 1.55) * 0.003;

      const desiredX = clamp(targetTiltRef.current.x + gyroOffsetRef.current.x + breathX, -1, 1);
      const desiredY = clamp(targetTiltRef.current.y + gyroOffsetRef.current.y + breathY, -1, 1);

      currentTiltRef.current.x += (desiredX - currentTiltRef.current.x) * tiltSmooth;
      currentTiltRef.current.y += (desiredY - currentTiltRef.current.y) * tiltSmooth;

      const tx = currentTiltRef.current.x;
      const ty = currentTiltRef.current.y;

      const armLeanDeg =
        activeArmRef.current === 'right'
          ? -1.1 * curlEnergy
          : activeArmRef.current === 'left'
          ? 1.1 * curlEnergy
          : 0;

      // 2. Apply subtle clamped (±4deg max) 3D perspective transforms across depth layers
      if (athleteLayerRef.current) {
        const rotY = clamp(tx * 3.4 + armLeanDeg, -4, 4);
        const rotX = clamp(-ty * 3.2 + curlEnergy * 0.8, -4, 4);
        const scale = 1 + breathScale + curlEnergy * 0.026;
        const zLift = curlEnergy * 14;
        athleteLayerRef.current.style.transform = `translate3d(${(tx * 4).toFixed(2)}px, ${(
          ty * 2.5 -
          curlEnergy * 3
        ).toFixed(2)}px, ${zLift.toFixed(2)}px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(
          2
        )}deg) scale(${scale.toFixed(4)})`;
      }

      if (backdropGlowRef.current) {
        const glowX = -tx * 16;
        const glowY = -ty * 10;
        const glowScale = 1 + Math.sin(tSec * 1.4) * 0.035 + curlEnergy * 0.1;
        const glowOpacity = 0.72 + Math.sin(tSec * 1.4) * 0.08 + curlEnergy * 0.25;
        backdropGlowRef.current.style.opacity = Math.min(1, glowOpacity).toFixed(3);
        backdropGlowRef.current.style.transform = `translate3d(${glowX.toFixed(2)}px, ${glowY.toFixed(
          2
        )}px, -36px) scale(${glowScale.toFixed(3)})`;
      }

      if (cardsLayerRef.current) {
        const cardX = tx * 8;
        const cardY = ty * 6;
        const cardRotY = clamp(tx * 2.4, -3.5, 3.5);
        const cardRotX = clamp(-ty * 2.1, -3.5, 3.5);
        cardsLayerRef.current.style.transform = `translate3d(${cardX.toFixed(2)}px, ${cardY.toFixed(
          2
        )}px, 34px) rotateX(${cardRotX.toFixed(2)}deg) rotateY(${cardRotY.toFixed(2)}deg)`;
      }

      rafRef.current = window.requestAnimationFrame(loop);
    };

    rafRef.current = window.requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [videoSrc]);

  const startSegment = (arm: CurlArm) => {
    const video = videoRef.current;
    if (!video || !videoSrc || videoFailed) return;

    if (video.readyState === 0) {
      try {
        video.load();
      } catch {
        // Ignore
      }
      return;
    }

    const duration = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 4.0;
    const splitTime = Math.min(2.0, duration * 0.5);
    const targetStart = arm === 'right' ? 0.0 : splitTime;

    if (Math.abs(video.currentTime - targetStart) > 0.14) {
      try {
        video.currentTime = targetStart;
      } catch {
        // Ignore seek guard
      }
    }

    activeArmRef.current = arm;
    isPlayingRef.current = true;
    setActiveCueArm(arm);
    setRepCount((c) => c + 1);

    video.playbackRate = queueRef.current.length > 0 ? 1.16 : 1.0;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        isPlayingRef.current = false;
        activeArmRef.current = null;
        setActiveCueArm(null);
      });
    }
  };

  const enqueueNextCurl = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    if (!videoSrc || videoFailed) return;

    if (isPlayingRef.current && queueRef.current.length >= MAX_QUEUED_REPS) {
      return;
    }

    const armToRun = nextArmRef.current;
    nextArmRef.current = armToRun === 'right' ? 'left' : 'right';

    if (!isPlayingRef.current) {
      startSegment(armToRun);
    } else {
      queueRef.current.push(armToRun);
      if (videoRef.current) {
        videoRef.current.playbackRate = 1.16;
      }
    }
  };

  const updateTiltFromClientCoords = (clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
    const ny = ((clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
    targetTiltRef.current = {
      x: clamp(nx, -1, 1),
      y: clamp(ny, -1, 1),
    };
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;

    updateTiltFromClientCoords(e.clientX, e.clientY);

    const now = performance.now();
    if (lastCursorYRef.current === null) {
      lastCursorYRef.current = e.clientY;
      return;
    }

    const deltaY = Math.abs(e.clientY - lastCursorYRef.current);
    if (
      deltaY >= CURSOR_MOVE_THRESHOLD_PX &&
      now - lastCursorTriggerTimeRef.current >= CURSOR_TRIGGER_COOLDOWN_MS
    ) {
      lastCursorYRef.current = e.clientY;
      lastCursorTriggerTimeRef.current = now;
      enqueueNextCurl();
    }
  };

  const handlePointerLeave = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    lastCursorYRef.current = null;
    targetTiltRef.current = { x: 0, y: 0 };
  };

  // Smooth touch-drag 3D tilt without blocking native vertical scroll (touch-action: pan-y)
  const handleTouchMove = (e: ReactTouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    updateTiltFromClientCoords(touch.clientX, touch.clientY);
  };

  const handleTouchEnd = () => {
    targetTiltRef.current = { x: 0, y: 0 };
  };

  const handleTapOrClick = () => {
    enqueueNextCurl();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enqueueNextCurl();
    }
  };

  const showVideo = Boolean(videoSrc && !videoFailed);

  // Wide, multi-stop elliptical mask that feathers all four sides smoothly into #0B0B0B
  const seamlessRadialMask =
    'radial-gradient(ellipse 68% 78% at 50% 45%, #000 34%, rgba(0,0,0,0.82) 54%, rgba(0,0,0,0.34) 74%, rgba(0,0,0,0.08) 88%, transparent 98%)';

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive 3D athlete performing alternating dumbbell curls. Tap or move cursor vertically to trigger a curl."
      onClick={handleTapOrClick}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`group relative cursor-pointer select-none touch-pan-y focus-visible:outline-2 focus-visible:outline-[#E85046] ${className}`}
      style={{ perspective: '1000px' }}
    >
      {/* 3D Preserve-3D Depth Stage */}
      <div
        ref={scene3dRef}
        className="relative h-full w-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Athlete Stage Box (shifted left on desktop if foregroundCards sit in outer-right column) */}
        <div
          className={`relative ${athleteClassName}`}
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* LAYER 1 (Z -36px): Subtle Warm Red-Gold Volumetric Spotlight Centered Behind Torso */}
          <div
            ref={backdropGlowRef}
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 will-change-transform"
            style={{
              opacity: 0.72,
              transform: 'translate3d(0px, 0px, -36px) scale(1)',
              background:
                'radial-gradient(ellipse 46% 52% at 50% 43%, rgba(232, 80, 70, 0.16) 0%, rgba(245, 168, 72, 0.05) 38%, rgba(11, 11, 11, 0) 72%)',
            }}
          />

          {/* LAYER 2 (Z 0px -> +14px): Feathered Elliptical-Masked Athlete (Zero Box Edges) */}
          <div
            ref={athleteLayerRef}
            className="relative h-full w-full will-change-transform"
            style={{
              transform: 'translate3d(0px, 0px, 0px) rotateX(0deg) rotateY(0deg) scale(1)',
            }}
          >
            <div
              className="relative h-full w-full"
              style={{
                WebkitMaskImage: seamlessRadialMask,
                maskImage: seamlessRadialMask,
              }}
            >
              {/* Instant Standing Athlete Fallback / Poster */}
              <img
                src={fallbackImageSrc}
                alt={alt}
                referrerPolicy="no-referrer"
                className={`h-full w-full object-cover object-top select-none mix-blend-lighten transition-opacity duration-300 ${
                  showVideo && videoReady ? 'opacity-0' : 'opacity-100'
                }`}
                style={{
                  filter: 'contrast(1.12) brightness(0.95)',
                }}
              />

              {/* 4-Second Alternating Curl Video with crushed black levels + lighten blend */}
              {showVideo && (
                <video
                  ref={videoRef}
                  src={videoSrc}
                  poster={fallbackImageSrc}
                  muted
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  disableRemotePlayback
                  onLoadedMetadata={(e) => {
                    const v = e.currentTarget;
                    if (Number.isFinite(v.duration) && v.duration > 0) {
                      v.pause();
                      setVideoReady(true);
                    }
                  }}
                  onLoadedData={(e) => {
                    const v = e.currentTarget;
                    v.pause();
                    setVideoReady(true);
                  }}
                  onEnded={() => {
                    if (queueRef.current.length > 0) {
                      const nextQueued = queueRef.current.shift()!;
                      startSegment(nextQueued);
                    } else {
                      isPlayingRef.current = false;
                      activeArmRef.current = null;
                      setActiveCueArm(null);
                    }
                  }}
                  onError={() => {
                    setVideoFailed(true);
                    setVideoReady(false);
                  }}
                  aria-label={alt}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top select-none mix-blend-lighten transition-opacity duration-300 ${
                    videoReady ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={{
                    filter: 'contrast(1.14) brightness(0.94)',
                  }}
                />
              )}
            </div>

            {/* Soft Perimeter Scrims Anchored to Athlete */}
            {children}

            {/* Sleek Minimal Athletic HUD Telemetry / Touch Ring (Never Collides with Cards) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-3 left-2 sm:bottom-5 sm:left-3 z-30 flex items-center gap-2 rounded-full border px-3 py-1.5 backdrop-blur-md transition-all duration-300 ${
                activeCueArm
                  ? 'border-[#E85046]/60 bg-[#0B0B0B]/80 ring-1 ring-[#E85046]/30 opacity-100'
                  : hasInteracted
                  ? 'border-white/12 bg-[#0B0B0B]/60 opacity-75'
                  : 'border-white/15 bg-[#0B0B0B]/70 opacity-100'
              }`}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span
                  className={`absolute inline-flex h-full w-full rounded-full bg-[#E85046] ${
                    activeCueArm || !hasInteracted ? 'animate-ping opacity-75' : 'opacity-0'
                  }`}
                />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E85046]" />
              </span>

              {activeCueArm ? (
                <span className="font-editorial text-[10px] font-semibold tracking-[0.14em] text-[#F5F5F5] uppercase tabular-nums whitespace-nowrap">
                  REP {String(repCount).padStart(2, '0')} · {activeCueArm === 'right' ? 'RIGHT ARM' : 'LEFT ARM'}
                </span>
              ) : hasInteracted ? (
                <span className="font-editorial text-[10px] font-medium tracking-[0.14em] text-[#D4D4D8] uppercase tabular-nums whitespace-nowrap">
                  REPS {String(repCount).padStart(2, '0')} · READY
                </span>
              ) : (
                <>
                  <span className="font-editorial text-[10px] font-semibold tracking-[0.12em] text-[#F5F5F5]/90 uppercase whitespace-nowrap lg:hidden">
                    Tap to curl · Drag to tilt
                  </span>
                  <span className="hidden lg:inline font-editorial text-[10px] font-semibold tracking-[0.12em] text-[#F5F5F5]/90 uppercase whitespace-nowrap">
                    3D Stage · Move or Click
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* LAYER 3 (Z +34px): Foreground Info Cards in Dedicated Clear Zone */}
        {foregroundCards && (
          <div
            ref={cardsLayerRef}
            className="pointer-events-none absolute inset-0 z-20 will-change-transform"
            style={{
              transform: 'translate3d(0px, 0px, 34px) rotateX(0deg) rotateY(0deg)',
              transformStyle: 'preserve-3d',
            }}
          >
            {foregroundCards}
          </div>
        )}
      </div>
    </div>
  );
}
