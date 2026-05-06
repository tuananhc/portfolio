import { projects, stack } from "@/data/projects";

export default function Projects() {
  return (
    <>
      <section id="projects" className="mb-20">
        <p className="text-xs tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-2 mb-8">
          // projects
        </p>
        <div className="flex flex-col divide-y divide-gray-200 border border-gray-200">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-6 p-6 hover:bg-gray-50 transition-colors no-underline group"
            >
              {/* Image / placeholder */}
              <div className="relative flex-shrink-0 w-40 border border-gray-200 bg-gray-50 flex items-center justify-center overflow-hidden self-stretch">
                {p.image ? (
                  <img src={p.image} alt={p.name} className="w-full h-full object-cover absolute inset-0 grayscale group-hover:grayscale-0 transition-all duration-300" />
                ) : (
                  <span className="text-xs text-gray-300 tracking-widest uppercase">{p.tag}</span>
                )}
              </div>

              {/* Text */}
              <div className="flex flex-col justify-center gap-1.5">
                <p className="text-sm text-gray-400 tracking-widest uppercase">{p.tag}</p>
                <p className="text-base font-bold text-black">{p.name}</p>
                <p className="text-base text-gray-600 leading-relaxed">{p.desc}</p>
                <p className="text-sm text-gray-300 group-hover:text-gray-400 transition-colors mt-1">
                  github ↗
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      <section id="stack" className="mb-20">
        <p className="text-xs tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-2 mb-8">
          // stack
        </p>
        <div className="flex flex-wrap gap-2">
          {stack.map((s) => (
            <span
              key={s}
              className="text-xs border border-gray-200 px-3 py-1 text-gray-400 tracking-wide"
            >
              {s}
            </span>
          ))}
        </div>
      </section>
    </>
  );
}
