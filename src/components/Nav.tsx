"use client";

export default function Nav() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + start;
    const duration = 1000;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = progress < 0.5
        ? 2 * progress * progress
        : -1 + (4 - 2 * progress) * progress;
      window.scrollTo(0, start + (end - start) * ease);
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  return (
    <nav className="flex justify-between items-center border-b border-gray-200 pb-4 mb-12">
      <span className="font-bold tracking-wide text-sm">_AC_</span>
      <ul className="flex gap-8 list-none">
        {["about", "timeline", "projects", "contact"].map((item) => (
          <li key={item}>
            <a
              href={`#${item}`}
              onClick={(e) => handleScroll(e, item)}
              className="text-gray-400 text-xs tracking-widest hover:text-black transition-colors no-underline"
            >
              {item}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
