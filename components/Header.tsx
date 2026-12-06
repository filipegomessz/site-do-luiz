import type { Site } from "@/data/site";

export function Header({ content }: { content: Site }) {
  const { ids, nav, langSwitch } = content.ui;

  const links = [
    { href: `#${ids.work}`, label: nav.work },
    { href: `#${ids.about}`, label: nav.about },
    { href: `#${ids.contact}`, label: nav.contact },
  ];

  return (
    <header className="mx-auto flex max-w-[86rem] items-baseline justify-between px-6 pt-10 sm:px-12">
      <a
        href={`#${ids.top}`}
        className="font-display text-sm tracking-tightest text-paper"
      >
        {content.name}
      </a>

      <nav className="flex items-baseline gap-6 text-sm text-mute sm:gap-8">
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="hidden transition-colors hover:text-paper sm:inline"
          >
            {l.label}
          </a>
        ))}
        <a
          href={langSwitch.href}
          title={langSwitch.title}
          className="transition-colors hover:text-paper"
        >
          {langSwitch.label}
        </a>
      </nav>
    </header>
  );
}
