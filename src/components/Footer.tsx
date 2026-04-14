export default function Footer() {
  return (
    <footer className="border-t border-gray-200 pt-6 flex justify-between items-center">
      <span className="text-xs text-gray-400">© 2025 [Your Name]</span>
      <div className="flex gap-6">
        {[
          { label: "github", href: "https://github.com" },
          { label: "linkedin", href: "https://linkedin.com" },
          { label: "email", href: "mailto:you@example.com" },
        ].map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="text-xs text-gray-400 hover:text-black transition-colors no-underline"
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
