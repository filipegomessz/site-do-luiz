// ============================================================
//  VERSÃO EM INGLÊS (nastedit.online/en/)
//
//  Mesmos campos do data/site.ts. Os vídeos, a foto e o e-mail
//  são os mesmos dos dois lados: mudou um link lá, mude aqui.
//
//  Faltando ou sobrando um campo aqui, o site NÃO compila. É de
//  propósito: impede uma das línguas de ficar velha em silêncio.
// ============================================================

import type { Site } from "./site";

export const siteEn: Site = {
  name: "Luiz Fernando",
  role: "Clip editor",
  email: "lftrosobrinho@gmail.com",

  photo: "/luiz.jpg",

  tagline:
    "I turn livestreams and podcasts into clips that hold attention from start to finish.",

  reel: [
    "https://drive.google.com/file/d/1D7R0SOv5fxIMjEK37JUiJgU7SMnqo5sf/preview",
    "https://drive.google.com/file/d/1wZjoUQKYFG6qt33xOr42n70llUxmi5uq/preview",
    "https://drive.google.com/file/d/1L75o5YGqn2pDnLOeEH_Iw78tHn4WQERo/preview",
    "https://drive.google.com/file/d/1mNoHliKxy45Ttuv0RMeZNRhJeOjwqnwq/preview",
  ],

  why: {
    title: "Why I edit",
    body: "I believe a good clip can change the way an idea reaches people. My job is to find the moments that stand out in each piece of content and deliver them in a format that's direct, fast-moving and easy to watch.",
  },

  story: {
    title: "How I got started",
    body: 'I started editing as a hobby at 14, cutting "best moments" out of gaming sessions with my friends. Over time I realized I was good at telling a story, building rhythm and getting a laugh out of whoever was watching.',
  },

  experience: {
    title: "Experience",
    body: "I've edited for channels with large audiences, handling the pacing, the captions, the sound and the cuts that keep people watching all the way through.",
  },

  focus: {
    title: "My focus",
    body: "Right now I focus on short-form editing, helping creators get their content in front of far more people. Most of what I do is short-form, but I also take on longer formats when a project calls for it, shaping the edit around what each piece is meant to do.",
  },

  craft: ["Pacing and cuts", "Captions", "Sound and mixing", "Vertical format"],

  // Nome próprio de canal não se traduz.
  channels: ["Renato Cariani Cortes", "Cortes Primos Agro", "IngCut Cortes"],

  socials: {
    instagram: "",
    youtube: "",
    whatsapp: "",
  },

  ui: {
    ids: { top: "top", work: "work", about: "about", contact: "contact" },

    nav: { work: "Work", about: "About", contact: "Contact" },

    reel: {
      region: "Video gallery",
      goTo: "Show video",
      previous: "Previous video",
      next: "Next video",
    },

    craftTitle: "What I handle",
    channelsTitle: "Channels",

    contact: {
      heading: "Got content to cut?",
      action: "Copy email",
      copied: "Copied",
    },

    langSwitch: { label: "PT", href: "/", title: "Ler em português" },
  },
};
