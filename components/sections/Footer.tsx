export function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: "Features",     href: "#features"     },
    { label: "How it works", href: "#how-it-works"  },
    { label: "Pricing",      href: "#pricing"       },
    { label: "Contact",      href: "mailto:hello@uptop.ai" },
    { label: "Privacy",      href: "#"              },
    { label: "Terms",        href: "#"              },
  ];

  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="shell flex flex-col items-center justify-between gap-6 sm:flex-row">
        {/* Logo + copyright */}
        <div>
          <p className="text-[16px] font-semibold tracking-[-0.03em] text-white">
            UpTop <span className="text-[#4f7cff]">AI</span>
          </p>
          <p className="mt-1.5 text-xs text-[#6b6b82]">
            © {year} UpTop AI. All rights reserved.
          </p>
        </div>

        {/* Links */}
        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2" role="list">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a
                  href={href}
                  className="text-xs text-[#6b6b82] transition-colors hover:text-[#9898b0]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
