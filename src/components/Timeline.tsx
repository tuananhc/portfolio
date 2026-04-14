"use client";

import { useEffect, useRef, useState } from "react";
import { experiences, Experience } from "@/data/experiences";

function SideCard({ exp }: { exp: Experience | null }) {
  if (!exp) {
    return (
      <div className="flex-1 border border-gray-200 p-7 min-h-64 flex items-start">
        <p className="text-gray-300 text-xs tracking-wide">← select a milestone</p>
      </div>
    );
  }

  return (
    <div className="border border-black p-7 min-h-64 w-full group">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-sm text-gray-400 tracking-widest mb-0.5">{exp.date}</p>
          <p className="text-2xl font-bold mb-0.5">{exp.title}</p>
          <p className="text-lg text-gray-600">{exp.org}</p>
        </div>
        {exp.logo && (
          <img src={exp.logo} alt={exp.org} className="h-10 mt-2 object-contain flex-shrink-0 mt-0.5 grayscale group-hover:grayscale-0 transition-all duration-300" />
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 mt-4">
        {exp.tags.map((t) => (
          <span
            key={t}
            className="text-sm border border-gray-200 px-2 py-0.5 text-gray-400 tracking-wide"
          >
            {t}
          </span>
        ))}
      </div>
      <hr className="border-gray-400 m-3" />
      <ul className="space-y-2">
        {exp.achievements.map((a, i) => (
          <li key={i} className="text-base text-gray-700 leading-relaxed flex gap-2">
            <span className="text-gray-300 shrink-0">→</span>
            <span>{a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const FADE_MS = 220;

export default function Timeline() {
  const [selected, setSelected] = useState<number | null>(null);
  const [displayed, setDisplayed] = useState<number | null>(null);
  const [visible, setVisible] = useState(false);
  const [entering, setEntering] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleSelect = (i: number) => {
    const next = i === selected ? null : i;

    if (timerRef.current) clearTimeout(timerRef.current);

    if (displayed === null) {
      setSelected(next);
      setDisplayed(next);
      setEntering(true);
      setVisible(next !== null);
    } else {
      setEntering(false);
      setVisible(false);
      timerRef.current = setTimeout(() => {
        setSelected(next);
        setDisplayed(next);
        setEntering(true);
        setVisible(next !== null);
      }, FADE_MS);
    }
  };

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current); }, []);

  return (
    <section id="timeline" className="mb-20">
      <p className="text-2xl tracking-widest uppercase font-bold border-b border-gray-200 pb-2 mb-8">
        // career timeline
      </p>
      <p className="text-gray-400 mb-6 tracking-wide">
        click a milestone to view details
      </p>

      <div className="flex gap-10 items-start">
        {/* Timeline list */}
        <div className="relative pl-8 flex-shrink-0 w-64">
          <div className="absolute left-[5px] top-[6px] bottom-0 w-px bg-gray-200" />
          {experiences.map((exp, i) => (
            <div
              key={i}
              onClick={() => handleSelect(i)}
              className="relative mb-6 cursor-pointer group"
            >
              <div
                className={`absolute -left-8 top-1 w-3.5 h-3.5 rounded-full border-2 border-black transition-all duration-200
                  ${selected === i ? "bg-black scale-110" : "bg-white group-hover:bg-black group-hover:scale-110"}`}
              />
              <p className="text-sm text-gray-400 tracking-wide mb-0.5">{exp.date.split("–")[0].trim()}</p>
              <p className={`text-base font-bold transition-colors ${selected === i ? "text-black" : "text-gray-700 group-hover:text-black"}`}>
                {exp.title}
              </p>
              <p className="text-sm text-gray-400">{exp.org}</p>
            </div>
          ))}
        </div>

        {/* Side card */}
        {displayed !== null ? (
          <div
            style={{
              transition: `opacity ${FADE_MS}ms ease, transform ${FADE_MS}ms ease`,
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : entering ? "translateX(20px)" : "translateX(-20px)",
            }}
            className="flex-1"
          >
            <SideCard exp={experiences[displayed]} />
          </div>
        ) : (
          <SideCard exp={null}/>
        )}
      </div>
    </section>
  );
}
