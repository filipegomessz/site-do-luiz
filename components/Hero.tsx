import type { Site } from "@/data/site";
import { Reel } from "./Reel";

// O herói é o trabalho. O nome é grande, mas quem manda na tela é o quadro.
export function Hero({ content }: { content: Site }) {
  const { ids } = content.ui;
  const [first, ...rest] = content.name.split(" ");

  return (
    <section
      id={ids.top}
      className="mx-auto max-w-[86rem] px-6 pb-24 pt-14 sm:px-12 sm:pt-20"
    >
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <h1 className="font-display text-[clamp(3.2rem,11vw,8.5rem)] leading-[0.86] tracking-tightest text-paper">
            {first}
            <br />
            {rest.join(" ")}
          </h1>

          <p className="mt-7 text-base text-mute">{content.role}</p>

          <p className="mt-5 max-w-[34ch] text-lg leading-relaxed text-paper sm:text-xl">
            {content.tagline}
          </p>
        </div>

        <div id={ids.work} className="scroll-mt-24 justify-self-center">
          <Reel content={content} />
        </div>
      </div>
    </section>
  );
}
