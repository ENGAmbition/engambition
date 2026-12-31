const LINKS = [
  { name: "Work", href: "#work" },
  { name: "Team", href: "#team" },
  { name: "Contact", href: "#contact" },
];

const LINK_STYLE = "pointer-events-auto underline-offset-[6px] hover:underline";

export function Nav() {
  return (
    <nav
      aria-label="Main"
      className="pointer-events-none absolute inset-x-0 top-0 z-3 flex h-[72px] items-center justify-between px-side text-[14px] font-bold desk:h-[88px] desk:text-[17px]"
    >
      <a href="#top" className={`${LINK_STYLE} font-black whitespace-nowrap font-stretch-125%`}>
        ENG Ambition
      </a>
      <div className="flex gap-[12px] desk:gap-[30px]">
        {LINKS.map(({ name, href }) => (
          <a key={href} href={href} className={LINK_STYLE}>
            {name}
          </a>
        ))}
      </div>
    </nav>
  );
}
