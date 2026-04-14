import { projects, stack } from "@/data/projects";

export default function Projects() {
  return (
    <>
      <section id="projects" className="mb-20">
        <p className="text-xs tracking-widest uppercase text-gray-400 border-b border-gray-200 pb-2 mb-8">
          // projects
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border border-gray-200 divide-x divide-y divide-gray-200">
          {projects.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 hover:bg-gray-50 transition-colors no-underline group"
            >
              <p className="text-sm text-gray-400 tracking-widest uppercase mb-2">{p.tag}</p>
              <p className="text-base font-bold text-black mb-1.5">{p.name}</p>
              <p className="text-base text-gray-600 leading-relaxed">{p.desc}</p>
              <p className="text-sm text-gray-300 mt-3 group-hover:text-gray-400 transition-colors">
                github ↗
              </p>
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
