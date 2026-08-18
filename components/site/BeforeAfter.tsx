"use client";

import Image from "next/image";
import { useId, useState } from "react";
import type { BeforeAfterPair } from "@/lib/projects";

/**
 * Before/after comparison slider. The drag handle is a real
 * <input type="range">, so keyboard (arrow keys), touch and screen readers
 * all work natively — no pointer-event re-implementation to get wrong.
 * Placeholder mode keeps the interaction demoable before real photos exist.
 */
export default function BeforeAfter({
  pair,
  placeholder = false,
}: {
  pair: BeforeAfterPair;
  placeholder?: boolean;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <figure>
      <div className="relative aspect-[4/3] select-none overflow-hidden rounded-md border border-line">
        {/* AFTER — full bleed underneath */}
        {placeholder ? (
          <div className="absolute inset-0 flex items-end bg-navy-800 p-4">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-on-navy-soft">
              After — photo to follow
              <span className="mt-1 block font-mono normal-case tracking-normal opacity-70">
                /public{pair.after}
              </span>
            </span>
          </div>
        ) : (
          <Image src={pair.after} alt="After" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        )}

        {/* BEFORE — clipped to slider position */}
        <div
          className="absolute inset-0"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
          aria-hidden="true"
        >
          {placeholder ? (
            <div className="absolute inset-0 flex items-end bg-paper-deep p-4">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-ink-faint">
                Before — photo to follow
                <span className="mt-1 block font-mono normal-case tracking-normal opacity-70">
                  /public{pair.before}
                </span>
              </span>
            </div>
          ) : (
            <Image src={pair.before} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          )}
        </div>

        {/* divider + handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-[2px] -translate-x-1/2 bg-paper shadow-[0_0_0_1px_rgb(20_32_44/0.25)]"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute top-1/2 left-1/2 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-paper text-navy-900 shadow-[var(--shadow-raised)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.6 7.4 4 12l4.6 4.6 1.4-1.4L6.8 12l3.2-3.2-1.4-1.4zm6.8 0-1.4 1.4 3.2 3.2-3.2 3.2 1.4 1.4L20 12l-4.6-4.6z" />
            </svg>
          </span>
        </div>

        {/* the real control — invisible range covering the whole figure */}
        <label htmlFor={id} className="sr-only">
          Drag to compare before and after
        </label>
        <input
          id={id}
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />

        {/* corner labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-xs bg-navy-900/80 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-on-navy">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-xs bg-navy-900/80 px-2 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.15em] text-on-navy">
          After
        </span>
      </div>
      {pair.caption ? (
        <figcaption className="mt-2 text-sm italic text-ink-faint">{pair.caption}</figcaption>
      ) : null}
    </figure>
  );
}
