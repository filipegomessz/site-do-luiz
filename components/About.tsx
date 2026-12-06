import Image from "next/image";
import type { Site } from "@/data/site";

export function About({ content }: { content: Site }) {
  const { ids, craftTitle, channelsTitle } = content.ui;
  const blocks = [content.why, content.story, content.experience, content.focus];

  return (
    <section
      id={ids.about}
      className="mx-auto max-w-[86rem] scroll-mt-20 px-6 py-24 sm:px-12 sm:py-32"
    >
      <div className="grid gap-16 lg:grid-cols-[20rem_1fr] lg:gap-24">
        <div>
          {content.photo && (
            <div
              className="relative w-full border border-rule"
              style={{ aspectRatio: "3 / 4" }}
            >
              <Image
                src={content.photo}
                alt={content.name}
                fill
                sizes="(max-width: 1024px) 70vw, 20rem"
                className="object-cover"
                priority
              />
            </div>
          )}

          <h2 className="mt-12 font-display text-sm tracking-tightest text-paper">
            {craftTitle}
          </h2>
          <ul className="mt-4 border-t border-rule">
            {content.craft.map((c) => (
              <li
                key={c}
                className="border-b border-rule py-3 text-[15px] text-mute"
              >
                {c}
              </li>
            ))}
          </ul>

          <h2 className="mt-12 font-display text-sm tracking-tightest text-paper">
            {channelsTitle}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-mute">
            {content.channels.join(", ")}
          </p>
        </div>

        <div className="grid gap-x-16 gap-y-14 sm:grid-cols-2">
          {blocks.map((b) => (
            <div key={b.title}>
              <h2 className="font-display text-xl tracking-tightest text-paper">
                {b.title}
              </h2>
              <p className="mt-4 max-w-[48ch] text-[15px] leading-[1.75] text-mute">
                {b.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
