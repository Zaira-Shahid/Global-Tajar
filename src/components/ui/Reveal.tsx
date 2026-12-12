"use client";
import { useInView } from "@/lib/use-in-view";

/** Fade + 24px rise, 0.6s (CSS in globals.css). `clip` = left-to-right clip-path reveal for images. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as = "div",
  variant = "rise",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section" | "article";
  variant?: "rise" | "clip";
}) {
  const [ref, seen] = useInView<HTMLElement>("-60px 0px");
  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      className={`${variant === "clip" ? "reveal-clip" : "reveal"} ${seen ? "is-in" : ""} ${className}`}
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
    >
      {children}
    </Tag>
  );
}
