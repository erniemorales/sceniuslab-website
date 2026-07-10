"use client";

import { ReactNode, useEffect, useRef } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
  direction?: "up" | "down" | "left" | "right" | "none";
}

const transforms: Record<string, string> = {
  up: "translateY(20px)",
  down: "translateY(-20px)",
  left: "translateX(20px)",
  right: "translateX(-20px)",
  none: "none",
};

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.6,
  className = "",
  direction = "up",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Generous buffer: don't animate elements already near the viewport
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
      return; // Already visible — leave as-is, no animation
    }

    // Hide instantly (no transition yet)
    el.style.opacity = "0";
    el.style.transform = transforms[direction];

    // Add transition in next frame so the hide is instant
    requestAnimationFrame(() => {
      el.style.transition = `opacity ${duration}s ease-out ${delay}s, transform ${duration}s ease-out ${delay}s`;
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "none";
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, duration, direction]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
