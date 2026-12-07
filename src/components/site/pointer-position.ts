import type { PointerEvent } from "react";

function updatePointerPosition(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;

  const { currentTarget, clientX, clientY } = event;
  const { left, top, width, height } = currentTarget.getBoundingClientRect();
  if (width === 0 || height === 0) return;

  const x = Math.min(1, Math.max(0, (clientX - left) / width));
  const y = Math.min(1, Math.max(0, (clientY - top) / height));
  currentTarget.style.setProperty("--pointer-x", String(x));
  currentTarget.style.setProperty("--pointer-y", String(y));
}

function resetPointerPosition(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.removeProperty("--pointer-x");
  event.currentTarget.style.removeProperty("--pointer-y");
}

export const pointerPositionHandlers = {
  onPointerMove: updatePointerPosition,
  onPointerLeave: resetPointerPosition,
  onPointerCancel: resetPointerPosition,
};
