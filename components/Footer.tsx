import type { Site } from "@/data/site";

export function Footer({ content }: { content: Site }) {
  const year = new Date().getFullYear();
  return (
    <footer className="mx-auto max-w-[86rem] px-6 pb-16 text-sm text-mute sm:px-12">
      <p>
        {year} {content.name}, {content.role}
      </p>
    </footer>
  );
}
