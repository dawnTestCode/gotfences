"use client";

import { useRef, useState } from "react";
import Image from "next/image";

// DEMO ONLY: before/after uses a single real job photo treated two ways
// (grayscale/darkened = "before"), same as the approved mockup did.
// The live version needs a real before/after pair shot from the same spot.
export default function BeforeAfter() {
  const ref = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState(50);
  const [dragging, setDragging] = useState(false);

  function setFromClientX(clientX: number) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const p = Math.max(2, Math.min(98, ((clientX - r.left) / r.width) * 100));
    setPos(p);
  }

  return (
    <div
      ref={ref}
      className="gf3-ba"
      onPointerDown={(e) => {
        setDragging(true);
        (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
        setFromClientX(e.clientX);
      }}
      onPointerMove={(e) => {
        if (dragging) setFromClientX(e.clientX);
      }}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
      role="slider"
      aria-label="Before and after comparison slider"
      aria-valuenow={Math.round(pos)}
      aria-valuemin={0}
      aria-valuemax={100}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") setPos((p) => Math.max(2, p - 4));
        if (e.key === "ArrowRight") setPos((p) => Math.min(98, p + 4));
      }}
    >
      <Image
        src="/images/gallery/IMG_4933.jpeg"
        alt="After: black wood rail fence and gate with barn in background"
        fill
        sizes="(max-width: 900px) 100vw, 1180px"
      />
      <div className="gf3-ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image
          src="/images/gallery/IMG_4933.jpeg"
          alt="Before (demo treatment of the same photo)"
          fill
          sizes="(max-width: 900px) 100vw, 1180px"
        />
      </div>
      <span className="gf3-ba-tag gf3-ba-tag-left">Before</span>
      <span className="gf3-ba-tag gf3-ba-tag-right">After</span>
      <div className="gf3-ba-line" style={{ left: `${pos}%` }} />
      <div className="gf3-ba-drag" style={{ left: `${pos}%` }}>‹ Drag ›</div>
    </div>
  );
}
