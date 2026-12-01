import { KeyboardEvent, PointerEvent as ReactPointerEvent, ReactNode, useEffect, useRef, useState } from 'react';

export type CurlArm = 'right' | 'left';

export interface HeroMotionControllerProps {
  /** 4-second alternating dumbbell curl video URL (0-2s right arm, 2-4s left arm) */
  videoSrc?: string;
  /** Standing athlete poster / fallback image for instant first paint */
  fallbackImageSrc: string;
  alt: string;
  /** Optional container className */
  className?: string;
  /** Optional overlay elements (perimeter gradients, floating glass cards) */
  children?: ReactNode;
}

const MAX_QUEUED_REPS = 2;
const CURSOR_MOVE_THRESHOLD_PX = 48;
const CURSOR_TRIGGER_COOLDOWN_MS = 560;

/**
 * Interactive Hero Motion Controller (Tap on Mobile + Vertical Cursor Motion on Desktop).
 *
 * Zero scroll-scrubbing so native page scroll stays 100% fluid.
 * Plays alternating 2-second curl segments:
 *   - Segment A ('right'): 0.0s -> 2.0s
 *   - Segment B ('left'):  2.0s -> 4.0s
 * Queues rapid interactions cleanly (max 2 waiting reps) without mid-curl jumps.
 */
export function HeroMotionController({
  videoSrc,
  fallbackImageSrc,
  alt,
  className = '',
  children,
}: HeroMotionControllerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [activeCueArm, setActiveCueArm] = useState<CurlArm | null>(null);

  // Playback & queue state kept in refs for zero-latency rAF accuracy
  const nextArmRef = useRef<CurlArm>('right');
  const activeArmRef = useRef<CurlArm | null>(null);
  const queueRef = useRef<CurlArm[]>([]);
  const isPlayingRef = useRef(false);
  const playbackRafRef = useRef<number | null>(null);

  // Subtle desktop cursor parallax & vertical curl-trigger tracking
  const lastCursorYRef = useRef<number | null>(null);
  const lastCursorTriggerTimeRef = useRef<number>(0);
  const parallaxTargetRef = useRef({ x: 0, y: 0 });
  const parallaxCurrentRef = useRef({ x: 0, y: 0 });
  const parallaxRafRef = useRef<number | null>(null);

  useEffect(() => {
    setVideoReady(false);
    setVideoFailed(false);
    activeArmRef.current = null;
    queueRef.current = [];
    isPlayingRef.current = false;
    nextArmRef.current = 'right';
  }, [videoSrc]);

  // Pre-warm metadata on iOS/Android Safari without blocking scroll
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
          // Ignore browser preload guards
        }
      }
    };

    window.addEventListener('touchstart', warmDecoder, { passive: true, once: true });
    return () => {
      window.removeEventListener('touchstart', warmDecoder);
    };
  }, [videoSrc]);

  // Cleanup any active animation frames on unmount
  useEffect(() => {
    return () => {
      if (playbackRafRef.current !== null) {
        window.cancelAnimationFrame(playbackRafRef.current);
      }
      if (parallaxRafRef.current !== null) {
        window.cancelAnimationFrame(parallaxRafRef.current);
      }
    };
  }, []);

  const stopPlaybackMonitor = () => {
    if (playbackRafRef.current !== null) {
      window.cancelAnimationFrame(playbackRafRef.current);
      playbackRafRef.current = null;
    }
  };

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
        // Ignore seek lock if decoder is still warming
      }
    }

    activeArmRef.current = arm;
    isPlayingRef.current = true;
    setActiveCueArm(arm);

    // Slightly brisker natural tempo when queued so rapid taps stay crisp without rushing
    video.playbackRate = queueRef.current.length > 0 ? 1.16 : 1.0;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        isPlayingRef.current = false;
        activeArmRef.current = null;
        setActiveCueArm(null);
      });
    }

    if (playbackRafRef.current === null) {
      const monitor = () => {
        const v = videoRef.current;
        if (!v || !isPlayingRef.current || !activeArmRef.current) {
          playbackRafRef.current = null;
          return;
        }

        const dur = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : 4.0;
        const mid = Math.min(2.0, dur * 0.5);
        const end = Math.max(mid + 0.15, dur - 0.045);
        const currentArm = activeArmRef.current;

        if (currentArm === 'right' && v.currentTime >= mid - 0.03) {
          if (queueRef.current.length > 0) {
            const nextQueued = queueRef.current.shift()!;
            if (nextQueued === 'left') {
              // Seamless continuous playback from Segment A (0-2s) right into Segment B (2-4s)
              activeArmRef.current = 'left';
              setActiveCueArm('left');
              v.playbackRate = queueRef.current.length > 0 ? 1.16 : 1.0;
            } else {
              startSegment(nextQueued);
              return;
            }
          } else {
            v.pause();
            isPlayingRef.current = false;
            activeArmRef.current = null;
            v.playbackRate = 1.0;
            setActiveCueArm(null);
            playbackRafRef.current = null;
            return;
          }
        } else if (currentArm === 'left' && (v.currentTime >= end || v.ended)) {
          if (queueRef.current.length > 0) {
            const nextQueued = queueRef.current.shift()!;
            startSegment(nextQueued);
            return;
          } else {
            v.pause();
            isPlayingRef.current = false;
            activeArmRef.current = null;
            v.playbackRate = 1.0;
            setActiveCueArm(null);
            playbackRafRef.current = null;
            return;
          }
        }

        playbackRafRef.current = window.requestAnimationFrame(monitor);
      };

      playbackRafRef.current = window.requestAnimationFrame(monitor);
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

    // Bound queue so rapid taps never stack endlessly or drop alternation order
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

  const kickParallaxLoop = () => {
    if (parallaxRafRef.current !== null) return;

    const step = () => {
      const target = parallaxTargetRef.current;
      const cur = parallaxCurrentRef.current;
      cur.x += (target.x - cur.x) * 0.12;
      cur.y += (target.y - cur.y) * 0.12;

      if (stageRef.current) {
        stageRef.current.style.transform = `translate3d(${(cur.x * 6).toFixed(2)}px, ${(
          cur.y * 4
        ).toFixed(2)}px, 0)`;
      }

      if (Math.abs(target.x - cur.x) < 0.002 && Math.abs(target.y - cur.y) < 0.002) {
        cur.x = target.x;
        cur.y = target.y;
        if (stageRef.current) {
          stageRef.current.style.transform = `translate3d(${(cur.x * 6).toFixed(2)}px, ${(
            cur.y * 4
          ).toFixed(2)}px, 0)`;
        }
        parallaxRafRef.current = null;
        return;
      }

      parallaxRafRef.current = window.requestAnimationFrame(step);
    };

    parallaxRafRef.current = window.requestAnimationFrame(step);
  };

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    // Only trigger cursor-motion curls for real desktop mice (never touch drag/scroll)
    if (e.pointerType !== 'mouse') return;

    const el = containerRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      parallaxTargetRef.current = {
        x: ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1,
        y: ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1,
      };
      kickParallaxLoop();
    }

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
    parallaxTargetRef.current = { x: 0, y: 0 };
    kickParallaxLoop();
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

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label="Interactive athlete performing alternating dumbbell curls. Tap or move cursor vertically to trigger a curl."
      onClick={handleTapOrClick}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group relative overflow-hidden bg-[#0B0B0B] cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#E94B4B] ${className}`}
    >
      {/* Subtle GPU parallax stage */}
      <div
        ref={stageRef}
        className="relative h-full w-full will-change-transform"
        style={{ transform: 'translate3d(0px, 0px, 0)' }}
      >
        {/* Subtle ambient coral rim glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: activeCueArm ? 0.34 : 0.14,
            background:
              'radial-gradient(ellipse 40% 45% at 48% 55%, rgba(233, 75, 75, 0.2) 0%, rgba(11, 11, 11, 0) 72%)',
          }}
        />

        {/* Instant Standing Athlete Fallback / Poster Layer */}
        <img
          src={fallbackImageSrc}
          alt={alt}
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover object-top select-none transition-opacity duration-200 ${
            showVideo && videoReady ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* 4-Second Alternating Dumbbell Curl Video */}
        {showVideo && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0B0B0B]">
            <div
              className="relative h-full aspect-[9/16] max-w-full"
              style={{
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 4%, #000 90%, transparent 100%)',
                maskImage:
                  'linear-gradient(to right, transparent 0%, #000 10%, #000 90%, transparent 100%), linear-gradient(to bottom, transparent 0%, #000 4%, #000 90%, transparent 100%)',
                WebkitMaskComposite: 'source-in',
                maskComposite: 'intersect',
              }}
            >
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
                    stopPlaybackMonitor();
                    isPlayingRef.current = false;
                    activeArmRef.current = null;
                    setActiveCueArm(null);
                  }
                }}
                onError={() => {
                  stopPlaybackMonitor();
                  setVideoFailed(true);
                  setVideoReady(false);
                }}
                aria-label={alt}
                className={`h-full w-full object-cover object-top select-none transition-opacity duration-200 ${
                  videoReady ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </div>
          </div>
        )}
      </div>

      {/* Minimal non-intrusive visual hint that fades gently after first tap/interaction */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-3 left-2 sm:bottom-5 sm:left-4 z-30 flex items-center gap-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md px-3 py-1.5 transition-opacity duration-500 ${
          hasInteracted ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <span className="relative flex h-2 w-2 shrink-0">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E94B4B] opacity-75" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E94B4B]" />
        </span>
        <span className="font-editorial text-[10px] font-semibold tracking-[0.16em] text-[#F5F3EF]/90 uppercase whitespace-nowrap lg:hidden">
          Tap to curl
        </span>
        <span className="hidden lg:inline font-editorial text-[10px] font-semibold tracking-[0.16em] text-[#F5F3EF]/90 uppercase whitespace-nowrap">
          Move cursor or click
        </span>
      </div>

      {/* Perimeter #0B0B0B fades & floating glass info cards */}
      {children}
    </div>
  );
}
