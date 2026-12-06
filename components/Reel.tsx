"use client";

import { useState } from "react";
import { motion, useReducedMotion, type PanInfo } from "framer-motion";
import type { Site } from "@/data/site";

// Os 4 clipes ficam numa tira dentro de uma janela 9:16 fixa.
// Trocar de clipe desliza a tira, então o próximo entra em cena
// enquanto o atual sai: é daí que vem a continuidade.
// Nada é escrito na galeria. Os textos abaixo são só de leitor de tela.
export function Reel({ content }: { content: Site }) {
  const t = content.ui.reel;
  const clips = content.reel;
  const total = clips.length;

  const [index, setIndex] = useState(0);
  // Clipe cujo player foi liberado pra dar play; null = ninguém tocando.
  const [live, setLive] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const go = (n: number) => {
    setIndex(Math.min(total - 1, Math.max(0, n)));
    setLive(null);
  };

  const onDragEnd = (_e: unknown, info: PanInfo) => {
    const { offset, velocity } = info;
    if (offset.x < -60 || velocity.x < -480) go(index + 1);
    else if (offset.x > 60 || velocity.x > 480) go(index - 1);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    }
  };

  return (
    <div className="w-full">
      <div
        role="group"
        aria-roledescription="carousel"
        aria-label={t.region}
        onKeyDown={onKeyDown}
        tabIndex={0}
        className="mx-auto"
        /* Largura amarrada à ALTURA da tela (36vh): é o que mantém o quadro
           inteiro e a linha do tempo acima da dobra, em vez de o 9:16 crescer
           até passar do rodapé. */
        style={{ width: "min(86vw, 36vh, 22rem)" }}
      >
        {/* A janela. Fio de 1px no lugar de borda arredondada com sombra. */}
        <div
          className="relative overflow-hidden border border-rule bg-ink"
          style={{ aspectRatio: "9 / 16" }}
        >
          <motion.div
            className="absolute inset-0 flex"
            animate={{ x: `-${index * 100}%` }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.78, ease: [0.16, 1, 0.3, 1] }
            }
          >
            {clips.map((src, n) => (
              {/* overflow-hidden aqui é obrigatório: o iframe abaixo é 108% e
                  transborda 4% pra cada lado. Sem o recorte na célula, a sobra
                  do clipe vizinho aparece como uma faixa na beirada da janela. */}
              <div key={src} className="relative h-full w-full shrink-0 overflow-hidden">
                <iframe
                  src={live === n ? `${src}?autoplay=1` : src}
                  title={`${t.goTo} ${n + 1}`}
                  allow="autoplay; encrypted-media; fullscreen"
                  allowFullScreen
                  tabIndex={n === index ? 0 : -1}
                  /* 108% recortado: tira a tarja preta que o Drive põe em volta */
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-0"
                  style={{ width: "108%", height: "108%" }}
                />
              </div>
            ))}
          </motion.div>

          {/* Camada que recebe o arraste: o iframe engole o ponteiro, então
              ela precisa ficar por cima. Some quando o clipe está tocando,
              pra devolver o controle ao player. */}
          {live !== index && (
            <motion.div
              className="absolute inset-0 cursor-grab active:cursor-grabbing"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.14}
              onDragEnd={onDragEnd}
              onClick={() => setLive(index)}
            />
          )}
        </div>

        {/* Linha do tempo: 4 segmentos. É controle, não rótulo. */}
        <div className="mt-4 flex gap-2">
          {clips.map((src, n) => (
            <button
              key={src}
              type="button"
              onClick={() => go(n)}
              aria-label={`${t.goTo} ${n + 1}`}
              aria-current={n === index}
              className="group flex h-6 flex-1 items-center"
            >
              <span
                className={`block w-full transition-[height,background-color] duration-300 ${
                  n === index
                    ? "h-[3px] bg-paper"
                    : "h-px bg-rule group-hover:bg-mute"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
