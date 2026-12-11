"use client";

import { useEffect } from "react";

/**
 * Smooth, slower page scrolling for wheel and trackpad.
 *
 * The page is scrolled by a small fraction of the wheel delta and eased over
 * frames, so one notch moves the page less and never jumps. Wheel input inside
 * a panel that can scroll on its own (a modal, the self-help guide) is left to
 * that panel. Pinch to zoom and keyboard scrolling are untouched.
 */
export function useSmoothWheel() {
  useEffect(() => {
    let target = 0;
    let current = 0;
    let frame = 0;
    let running = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    function animate() {
      current += (target - current) * 0.24;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        running = false;
        window.scrollTo(0, current);
        frame = 0;
        return;
      }
      window.scrollTo(0, current);
      frame = requestAnimationFrame(animate);
    }

    /** True when the wheel belongs to a nested scroller instead of the page. */
    function ownedByInner(element: Element | null, deltaY: number) {
      let node = element as HTMLElement | null;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = getComputedStyle(node);
        const scrollable =
          (style.overflowY === "auto" || style.overflowY === "scroll") &&
          node.scrollHeight > node.clientHeight + 1;
        if (scrollable) {
          const canGoDown = node.scrollTop + node.clientHeight < node.scrollHeight - 1;
          const canGoUp = node.scrollTop > 1;
          if ((deltaY > 0 && canGoDown) || (deltaY < 0 && canGoUp)) return true;
        }
        node = node.parentElement;
      }
      return false;
    }

    function onWheel(event: WheelEvent) {
      if (event.ctrlKey || event.defaultPrevented) return;
      if (event.deltaMode !== 0) return; // Firefox reports lines; leave it alone.
      if (maxScroll() <= 0) return;
      if (ownedByInner(event.target as Element | null, event.deltaY)) return;

      // 0.55 of the browser's own step: slower, and short of a full screen.
      const step = event.deltaY * 0.55;
      if (Math.abs(step) < 1) return;

      event.preventDefault();
      if (!running) {
        running = true;
        current = window.scrollY;
        target = current;
      } else {
        // Keep the eased position in sync if the page moved by other means.
        current = window.scrollY;
      }
      target = Math.min(maxScroll(), Math.max(0, target + step));
      if (!frame) frame = requestAnimationFrame(animate);
    }

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
