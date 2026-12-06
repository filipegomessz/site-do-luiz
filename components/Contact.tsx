import type { Site } from "@/data/site";
import { CopyEmail } from "./CopyEmail";

export function Contact({ content }: { content: Site }) {
  const { ids, contact } = content.ui;
  const { instagram, youtube, whatsapp } = content.socials;
  const socials = [
    { label: "Instagram", href: instagram },
    { label: "YouTube", href: youtube },
    { label: "WhatsApp", href: whatsapp },
  ].filter((s) => s.href);

  return (
    <section
      id={ids.contact}
      className="mx-auto max-w-[86rem] scroll-mt-20 border-t border-rule px-6 py-24 sm:px-12 sm:py-32"
    >
      <h2 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] leading-[0.9] tracking-tightest text-paper">
        {contact.heading}
      </h2>

      <div className="mt-12 flex flex-wrap items-baseline gap-x-10 gap-y-5">
        <a
          href={`mailto:${content.email}`}
          className="text-lg text-paper underline decoration-rule underline-offset-[6px] transition-colors hover:decoration-paper sm:text-2xl"
        >
          {content.email}
        </a>

        <CopyEmail
          content={content}
          className="text-sm text-mute transition-colors hover:text-paper"
        >
          {contact.action}
        </CopyEmail>

        {socials.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-mute transition-colors hover:text-paper"
          >
            {s.label}
          </a>
        ))}
      </div>
    </section>
  );
}
