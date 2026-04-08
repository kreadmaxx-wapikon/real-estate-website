"use client";

import { useEffect, useMemo, useRef, useState } from "react";

export default function PropertyGallery({
  images,
}: {
  images: Array<{ url: string }>;
}) {
  const safeImages = useMemo(
    () => images.filter((img) => typeof img?.url === "string" && img.url.length),
    [images]
  );
  const [index, setIndex] = useState(0);
  const [is360Mode, setIs360Mode] = useState(false);
  const [pan, setPan] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const viewerRef = useRef<HTMLDivElement>(null);

  const active = safeImages[index] ?? safeImages[0];

  function clampPan(v: number) {
    return Math.max(0, Math.min(100, v));
  }

  function handleDrag(clientX: number, rect: DOMRect) {
    const relative = ((clientX - rect.left) / rect.width) * 100;
    setPan(clampPan(relative));
  }

  async function toggleFullscreen() {
    const viewer = viewerRef.current;
    if (!viewer) return;

    if (!document.fullscreenElement) {
      try {
        await viewer.requestFullscreen();
      } catch {
        // no-op: browser may block fullscreen without direct interaction
      }
      return;
    }

    await document.exitFullscreen();
  }

  useEffect(() => {
    function onFullscreenChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }
    document.addEventListener("fullscreenchange", onFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", onFullscreenChange);
  }, []);

  useEffect(() => {
    if (!is360Mode || !autoRotate) return;
    const timer = window.setInterval(() => {
      setPan((p) => (p >= 100 ? 0 : p + 0.6));
    }, 30);
    return () => window.clearInterval(timer);
  }, [is360Mode, autoRotate]);

  if (safeImages.length === 0) {
    return (
      <div className="aspect-[16/10] w-full rounded-2xl border border-slate-200/60 bg-slate-50/80 p-6 text-sm text-slate-500 shadow-inner">
        No images available.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div
        ref={viewerRef}
        className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-slate-200/60 bg-slate-50 shadow-xl shadow-slate-900/10"
      >
        {is360Mode ? (
          <div
            role="img"
            aria-label="Interactive 360 degree property preview"
            className="h-full w-full cursor-grab active:cursor-grabbing"
            style={{
              backgroundImage: `url(${active.url})`,
              backgroundPosition: `${pan}% 50%`,
              // Repeat horizontally so panoramic images can be explored seamlessly.
              backgroundRepeat: "repeat-x",
              backgroundSize: "auto 100%",
            }}
            onPointerDown={(e) => {
              setIsDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              handleDrag(e.clientX, e.currentTarget.getBoundingClientRect());
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            onPointerLeave={() => setIsDragging(false)}
            onPointerMove={(e) => {
              if (!isDragging) return;
              handleDrag(e.clientX, e.currentTarget.getBoundingClientRect());
            }}
          />
        ) : (
          <img
            src={active.url}
            alt="Property image"
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
          />
        )}

        <div className="absolute right-3 top-3 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setIs360Mode((v) => !v)}
            className={[
              "rounded-xl border px-3 py-1.5 text-xs font-bold shadow-lg backdrop-blur-md transition",
              is360Mode
                ? "border-indigo-200/80 bg-indigo-600 text-white"
                : "border-slate-200/70 bg-white/90 text-slate-800 hover:bg-white",
            ].join(" ")}
            aria-pressed={is360Mode}
            aria-label={is360Mode ? "Disable 360 view mode" : "Enable 360 view mode"}
          >
            360°
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="rounded-xl border border-slate-200/70 bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-lg backdrop-blur-md transition hover:bg-white"
            aria-label={isFullscreen ? "Exit full screen" : "Open full screen"}
          >
            {isFullscreen ? "Exit" : "Full"}
          </button>
        </div>

        {is360Mode ? (
          <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 rounded-xl border border-white/20 bg-slate-900/50 px-3 py-2 text-xs text-white/90 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={[
                "rounded-lg border px-2 py-1 font-semibold transition",
                autoRotate
                  ? "border-indigo-200/70 bg-indigo-500 text-white"
                  : "border-white/30 bg-white/10 text-white/90 hover:bg-white/20",
              ].join(" ")}
              aria-pressed={autoRotate}
              aria-label={autoRotate ? "Stop auto rotate" : "Start auto rotate"}
            >
              {autoRotate ? "Pause rotate" : "Auto rotate"}
            </button>
            <span className="truncate">Drag/Swipe to rotate</span>
          </div>
        ) : null}

        {safeImages.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setIndex((i) => (i - 1 + safeImages.length) % safeImages.length)
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-2xl border border-slate-200/60 bg-white/90 px-3 py-2 text-sm font-bold text-luxury-secondary shadow-lg backdrop-blur-md transition hover:scale-105 hover:shadow-xl"
            >
              Prev
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => setIndex((i) => (i + 1) % safeImages.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-2xl border border-slate-200/60 bg-white/90 px-3 py-2 text-sm font-bold text-luxury-secondary shadow-lg backdrop-blur-md transition hover:scale-105 hover:shadow-xl"
            >
              Next
            </button>
          </>
        ) : null}
      </div>

      {safeImages.length > 1 ? (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {safeImages.map((img, i) => (
            <button
              key={img.url}
              type="button"
              onClick={() => {
                setIndex(i);
                setPan(50);
                setIs360Mode(false);
                setAutoRotate(false);
              }}
              className={[
                "relative h-20 w-24 overflow-hidden rounded-2xl border bg-white shadow-md transition",
                i === index
                  ? "border-luxury-primary ring-2 ring-luxury-primary/25"
                  : "border-slate-200/80 hover:border-luxury-primary/40",
              ].join(" ")}
              aria-label={`Select image ${i + 1}`}
            >
              <img
                src={img.url}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

