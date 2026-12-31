"use client";

import { useEffect } from "react";

/** True when the page is larger than normal, by pinching or by browser zoom. */
function isZoomedIn() {
  const pinchScale = window.visualViewport?.scale ?? 1;
  const browserZoom = window.outerWidth / window.innerWidth;
  return pinchScale > 1.01 || browserZoom > 1.05;
}

/**
 * Touchpad pinch can zoom in and back out to normal size, but never smaller.
 * Browser zoom (Ctrl +/-, the menu, Ctrl + mouse wheel) and pinching on
 * touchscreens are not affected.
 */
export function LimitPinchZoom() {
  useEffect(() => {
    // Browsers report a touchpad pinch as a wheel event with ctrlKey set, even
    // though the Ctrl key is not pressed. Track the real key to tell them apart.
    let ctrlPressed = false;

    function handleKey(event: KeyboardEvent) {
      ctrlPressed = event.ctrlKey;
    }

    function handleBlur() {
      ctrlPressed = false;
    }

    function handleWheel(event: WheelEvent) {
      const isPinchOut = event.ctrlKey && !ctrlPressed && event.deltaY > 0;
      if (isPinchOut && !isZoomedIn()) event.preventDefault();
    }

    window.addEventListener("keydown", handleKey);
    window.addEventListener("keyup", handleKey);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("wheel", handleWheel, { passive: false });

    return () => {
      window.removeEventListener("keydown", handleKey);
      window.removeEventListener("keyup", handleKey);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("wheel", handleWheel);
    };
  }, []);

  return null;
}
