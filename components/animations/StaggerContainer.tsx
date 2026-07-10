"use client";

import { ReactNode, useEffect, useRef } from "react";

interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
  delay?: number;
}

export default function StaggerContainer({
  children,
  className = "",
  staggerDelay = 0.1,
  delay = 0,
}: StaggerContainerProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100 && rect.bottom > -100) {
      return; // Already near viewport — no animation
    }

    // Find all direct StaggerItem children
    const items = el.querySelectorAll<HTMLElement>(":scope > [data-stagger-item]");

    // Hide all items instantly
    items.forEach((item) => {
      item.style.opacity = "0";
      item.style.transform = "translateY(20px)";
    });

    // Add staggered transitions in next frame
    requestAnimationFrame(() => {
      items.forEach((item, index) => {
        const itemDelay = delay + index * staggerDelay;
        item.style.transition = `opacity 0.5s ease-out ${itemDelay}s, transform 0.5s ease-out ${itemDelay}s`;
      });
    });

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          items.forEach((item) => {
            item.style.opacity = "1";
            item.style.transform = "none";
          });
          observer.disconnect();
        }
      },
      { rootMargin: "-40px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [staggerDelay, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className} data-stagger-item>
      {children}
    </div>
  );
}
