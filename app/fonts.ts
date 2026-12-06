import { Archivo, Archivo_Black } from "next/font/google";

// Uma superfamília só. O contraste vem do peso, não de duas fontes brigando.
const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-text",
  display: "swap",
});

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-display",
  display: "swap",
});

export const fontVars = `${archivo.variable} ${archivoBlack.variable}`;
