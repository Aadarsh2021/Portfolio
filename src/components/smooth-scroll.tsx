"use client";

import React, { useEffect } from "react";
import { ReactLenis, useLenis } from "@/lib/lenis";

interface LenisProps {
  children: React.ReactNode;
  isInsideModal?: boolean;
}

const BUTTER_EASING = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

function SmoothScroll({ children, isInsideModal = false }: LenisProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!lenis || isInsideModal) return;

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const path = href.slice(0, hashIndex);
      const hash = href.slice(hashIndex + 1);
      if (!hash) return;

      if (path === "" || path === "/" || path === window.location.pathname) {
        const el = document.getElementById(hash);
        if (el) {
          e.preventDefault();
          lenis.scrollTo(el, {
            offset: -72,
            duration: 0.85,
            easing: BUTTER_EASING,
          });
        }
      }
    };

    document.addEventListener("click", handleAnchorClick);
    return () => document.removeEventListener("click", handleAnchorClick);
  }, [lenis, isInsideModal]);

  return (
    <ReactLenis
      root
      options={{
        duration: 0.9,
        easing: BUTTER_EASING,
        smoothWheel: true,
        wheelMultiplier: 1.05,
        prevent: (node) => {
          if (isInsideModal) return true;
          return node.classList.contains("modall");
        },
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
