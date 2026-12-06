// ============================================================
//  EDITE AQUI — todo o conteúdo do site fica neste arquivo.
//
//  Este é o site em PORTUGUÊS (nastedit.online).
//  A versão em inglês fica em data/site-en.ts e tem exatamente
//  os mesmos campos. Mexeu num, confira o outro: se faltar um
//  campo lá, o build falha em vez de publicar pela metade.
// ============================================================

export const site = {
  name: "Luiz Fernando",
  role: "Editor de Cortes",
  email: "lftrosobrinho@gmail.com",

  // ----- FOTO -----
  // Imagem em /public (ex.: public/luiz.jpg). Deixe "" pra esconder.
  photo: "/luiz.jpg",

  tagline:
    "Transformo lives e podcasts em cortes que prendem a atenção do início ao fim.",

  // ----- OS 4 VÍDEOS -----
  // Só os links, sem título e sem canal: a galeria não escreve nada.
  // O link do Drive vem como .../view?usp=sharing — troque o final
  // por /preview, senão o vídeo não abre dentro do site.
  reel: [
    "https://drive.google.com/file/d/1D7R0SOv5fxIMjEK37JUiJgU7SMnqo5sf/preview",
    "https://drive.google.com/file/d/1wZjoUQKYFG6qt33xOr42n70llUxmi5uq/preview",
    "https://drive.google.com/file/d/1L75o5YGqn2pDnLOeEH_Iw78tHn4WQERo/preview",
    "https://drive.google.com/file/d/1mNoHliKxy45Ttuv0RMeZNRhJeOjwqnwq/preview",
  ],

  // ----- SEÇÕES DE TEXTO -----
  why: {
    title: "Por que eu edito",
    body: "Acredito que um bom corte é capaz de transformar a forma como uma ideia chega até as pessoas. Meu trabalho é encontrar os momentos mais marcantes de cada conteúdo e entregá-los em um formato direto, dinâmico e fácil de consumir.",
  },

  story: {
    title: "Minha trajetória",
    body: 'Comecei a editar vídeos como hobby, fazendo "melhores momentos" jogando videogame com meus amigos, aos 14 anos. Com o tempo, percebi que tinha facilidade para contar histórias, criar ritmo e arrancar algumas risadas de quem assistia.',
  },

  experience: {
    title: "Experiência",
    body: "Tenho experiência com edição para canais de grande alcance, cuidando do ritmo, das legendas, do som e dos cortes estratégicos que prendem a atenção do espectador do início ao fim.",
  },

  focus: {
    title: "Meu foco",
    body: "Atualmente foco em edição de vídeos curtos, ajudando criadores a multiplicarem o alcance dos seus conteúdos. Meu trabalho é voltado principalmente para formatos curtos, mas também posso assumir projetos em formatos mais longos quando necessário, adaptando a edição à proposta e ao objetivo de cada conteúdo.",
  },

  // ----- O QUE EU CUIDO -----
  // Lista seca, sem card e sem frase de propaganda embaixo.
  craft: ["Ritmo e corte", "Legendas", "Som e mixagem", "Formato vertical"],

  // ----- CANAIS ATENDIDOS -----
  channels: ["Renato Cariani Cortes", "Cortes Primos Agro", "IngCut Cortes"],

  // ----- REDES (opcional) — deixe "" para esconder -----
  socials: {
    instagram: "",
    youtube: "",
    whatsapp: "", // ex.: "https://wa.me/55SEUNUMERO"
  },

  // ============================================================
  //  RÓTULOS DA INTERFACE
  // ============================================================
  ui: {
    // Âncoras na barra de endereço. Minúsculas, sem acento e sem espaço.
    ids: { top: "topo", work: "trabalho", about: "sobre", contact: "contato" },

    nav: { work: "Trabalho", about: "Sobre", contact: "Contato" },

    reel: {
      // Só para leitor de tela. Nada disso aparece escrito na galeria.
      region: "Galeria de vídeos",
      goTo: "Ver vídeo", // vira "Ver vídeo 2"
      previous: "Vídeo anterior",
      next: "Próximo vídeo",
    },

    craftTitle: "O que eu cuido",
    channelsTitle: "Canais",

    contact: {
      heading: "Tem conteúdo pra cortar?",
      action: "Copiar e-mail",
      copied: "Copiado",
    },

    langSwitch: { label: "EN", href: "/en/", title: "Read in English" },
  },
};

export type Site = typeof site;
