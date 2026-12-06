// Marcas de enquadramento nos quatro cantos da tela.
// É o único recurso estrutural do site: em vez de enfeitar, diz do que
// o site trata, que é enquadrar imagem.
export function Frame() {
  const mark = "absolute bg-rule";
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50">
      <span className={`${mark} left-4 top-4 h-px w-6 sm:left-6 sm:top-6 sm:w-8`} />
      <span className={`${mark} left-4 top-4 h-6 w-px sm:left-6 sm:top-6 sm:h-8`} />

      <span className={`${mark} right-4 top-4 h-px w-6 sm:right-6 sm:top-6 sm:w-8`} />
      <span className={`${mark} right-4 top-4 h-6 w-px sm:right-6 sm:top-6 sm:h-8`} />

      <span className={`${mark} bottom-4 left-4 h-px w-6 sm:bottom-6 sm:left-6 sm:w-8`} />
      <span className={`${mark} bottom-4 left-4 h-6 w-px sm:bottom-6 sm:left-6 sm:h-8`} />

      <span className={`${mark} bottom-4 right-4 h-px w-6 sm:bottom-6 sm:right-6 sm:w-8`} />
      <span className={`${mark} bottom-4 right-4 h-6 w-px sm:bottom-6 sm:right-6 sm:h-8`} />
    </div>
  );
}
