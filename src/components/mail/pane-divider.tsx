"use client";

import { useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

type PaneDividerProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  defaultValue: number;
  onChange: (value: number) => void;
};

const KEYBOARD_STEP = 16;

/**
 * Sits on the rule between two panes. It reads as a hairline until you reach
 * for it, so the seam stays quiet but is always grabbable.
 */
export function PaneDivider(props: PaneDividerProps) {
  const dragging = useRef<{ startX: number; startValue: number } | null>(null);

  const clamp = useCallback(
    (value: number) => Math.min(props.max, Math.max(props.min, Math.round(value))),
    [props.max, props.min],
  );

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.button !== 0) return;
    dragging.current = { startX: event.clientX, startValue: props.value };
    event.currentTarget.setPointerCapture(event.pointerId);
    document.body.classList.add("is-resizing");
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragging.current;
    if (!drag) return;
    props.onChange(clamp(drag.startValue + (event.clientX - drag.startX)));
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragging.current) return;
    dragging.current = null;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    document.body.classList.remove("is-resizing");
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const step = event.shiftKey ? KEYBOARD_STEP * 4 : KEYBOARD_STEP;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      props.onChange(clamp(props.value - step));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      props.onChange(clamp(props.value + step));
    } else if (event.key === "Home") {
      event.preventDefault();
      props.onChange(props.min);
    } else if (event.key === "End") {
      event.preventDefault();
      props.onChange(props.max);
    } else if (event.key === "Enter") {
      event.preventDefault();
      props.onChange(props.defaultValue);
    }
  }

  return (
    <div
      role="separator"
      aria-orientation="vertical"
      aria-label={label(props.label)}
      aria-valuenow={props.value}
      aria-valuemin={props.min}
      aria-valuemax={props.max}
      tabIndex={0}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={() => props.onChange(props.defaultValue)}
      onKeyDown={onKeyDown}
      className={cn(
        "group relative z-10 -ml-px hidden w-[3px] shrink-0 cursor-col-resize touch-none md:block",
        "focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring",
      )}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-px w-px bg-transparent transition-colors group-hover:bg-ink/30 group-focus-visible:bg-ink/30"
      />
    </div>
  );
}

function label(name: string) {
  return `Resize ${name}. Arrow keys adjust, Enter resets.`;
}
