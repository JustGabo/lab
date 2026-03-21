"use client";

import { useEffect, useState } from "react";
import { FONT_CLASSES } from "./font_classes";

type Props = {
  text: string;
  interval?: number;
};

function randomFont(options: string[], exclude?: string): string {
  const list = exclude ? options.filter((f) => f !== exclude) : options;
  return list[Math.floor(Math.random() * list.length)];
}

export default function RandomFontText({
  text,
  interval = 240,
}: Props) {
  const letters = text.split("");

  const initialFonts = letters.map(
    (_, i) => FONT_CLASSES[i % FONT_CLASSES.length]
  );
  const initialWeights = letters.map((_, i) => (i % 2 === 0 ? 400 : 700));
  const [fonts, setFonts] = useState<string[]>(initialFonts);
  const [weights, setWeights] = useState<number[]>(initialWeights);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    setFonts(text.split("").map(() => randomFont(FONT_CLASSES)));
    setWeights(text.split("").map(() => (Math.random() > 0.5 ? 700 : 400)));
  }, [mounted, text]);

  useEffect(() => {
    if (!mounted) return;
    const id = setInterval(() => {
      const index = Math.floor(Math.random() * letters.length);
      setFonts((prev) => {
        const next = [...prev];
        next[index] = randomFont(FONT_CLASSES, next[index]);
        return next;
      });
      setWeights((prev) => {
        const next = [...prev];
        next[index] = Math.random() > 0.5 ? 800 : 400;
        return next;
      });
    }, interval);
    return () => clearInterval(id);
  }, [mounted, interval, letters.length]);

  return (
    <span className="text-neutral-700 flex gap-1 items-center justify-center w-full h-full">
      {letters.map((char, i) => (
        <span
          key={i}
          className={fonts[i]}
          style={{
            fontSize: 60,
            fontWeight: weights[i],
            transition: "font-family 0.25s ease",
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}
