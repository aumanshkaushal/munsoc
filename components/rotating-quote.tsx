"use client";

import { useEffect, useState } from "react";
import { quotes } from "@/lib/quotes";

const ROTATE_MS = 7_000;
const FADE_MS = 1100;

export function RotatingQuote() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let swapTimer: ReturnType<typeof setTimeout> | undefined;
    const interval = setInterval(() => {
      setVisible(false);
      swapTimer = setTimeout(() => {
        setIndex((i) => (i + 1) % quotes.length);
        setVisible(true);
      }, FADE_MS);
    }, ROTATE_MS);

    return () => {
      clearInterval(interval);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, []);

  const quote = quotes[index];

  return (
    <figure className="reveal max-w-4xl">
      <div
        style={{ transitionDuration: `${FADE_MS}ms` }}
        className={`transition-opacity ease-in-out ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        <blockquote>
          <p className="font-serif text-[clamp(2.2rem,5.4vw,4.5rem)] font-normal leading-[1.07] tracking-[-0.02em] text-balance text-foreground">
            <span aria-hidden="true" className="text-accent">
              &ldquo;
            </span>
            {quote.text}
            <span aria-hidden="true" className="text-accent">
              &rdquo;
            </span>
          </p>
        </blockquote>
        <figcaption className="mt-7 font-typewriter text-sm lowercase text-muted-foreground sm:text-base">
          <cite className="not-italic">~ {quote.author}</cite>
        </figcaption>
      </div>
    </figure>
  );
}
