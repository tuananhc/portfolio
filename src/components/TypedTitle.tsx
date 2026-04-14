"use client";

import { useEffect, useState } from "react";

const titles = [
  "Software Engineer",
  "Data Engineer",
  "Problem Solver",
  "All Around Nerd",
];

const TYPE_SPEED = 60;
const DELETE_SPEED = 40;
const PAUSE_AFTER_TYPE = 1800;
const PAUSE_AFTER_DELETE = 400;

export default function TypedTitle() {
  const [displayed, setDisplayed] = useState(titles[0]);
  const [titleIndex, setTitleIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "deleting" | "paused">("paused");

  useEffect(() => {
    const current = titles[titleIndex];
    const next = titles[(titleIndex + 1) % titles.length];

    if (phase === "paused") {
      const id = setTimeout(() => setPhase("deleting"), PAUSE_AFTER_TYPE);
      return () => clearTimeout(id);
    }

    if (phase === "deleting") {
      if (displayed.length === 0) {
        const id = setTimeout(() => {
          setTitleIndex((i) => (i + 1) % titles.length);
          setPhase("typing");
        }, PAUSE_AFTER_DELETE);
        return () => clearTimeout(id);
      }
      const id = setTimeout(
        () => setDisplayed((d) => d.slice(0, -1)),
        DELETE_SPEED
      );
      return () => clearTimeout(id);
    }

    if (phase === "typing") {
      if (displayed === next) {
        const id = setTimeout(() => setPhase("paused"), PAUSE_AFTER_TYPE);
        return () => clearTimeout(id);
      }
      const id = setTimeout(
        () => setDisplayed(next.slice(0, displayed.length + 1)),
        TYPE_SPEED
      );
      return () => clearTimeout(id);
    }
  }, [displayed, phase, titleIndex]);

  return (
    <p className="text-xs text-gray-400 tracking-widest uppercase mb-4">
      //{" "}
      <span>
        {displayed}
        <span className="animate-blink">_</span>
      </span>
    </p>
  );
}
