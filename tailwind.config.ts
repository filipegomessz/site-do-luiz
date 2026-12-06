import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Monocromático de propósito: a única cor da página sai dos vídeos.
        ink: "#000000", // preto real, é onde vídeo se assiste
        raise: "#0a0a0a", // superfície levemente erguida, usada pouco
        rule: "#262626", // fio de 1px
        mute: "#8c8c8c", // texto secundário
        paper: "#ededeb", // texto principal
      },
      fontFamily: {
        sans: ["var(--font-text)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.045em",
      },
    },
  },
  plugins: [],
};

export default config;
