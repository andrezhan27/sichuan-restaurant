import { menuImages } from "@/data/menu";
import type { LocalizedText } from "@/data/translations";
import heroPhoto from "@/public/restaurant/sichuan-hero-desktop.webp";
import heroMobilePhoto from "@/public/restaurant/sichuan-hero-mobile.webp";
import christmasTreePhoto from "@/public/restaurant/space-christmas-tree.webp";
import diningBanquettePhoto from "@/public/restaurant/space-dining-banquette.webp";
import diningTablesPhoto from "@/public/restaurant/space-dining-tables.webp";
import fanWallPhoto from "@/public/restaurant/space-fan-wall.webp";
import koiLightsPhoto from "@/public/restaurant/space-koi-lights.webp";
import lanternEntrancePhoto from "@/public/restaurant/space-lantern-entrance.webp";
import neonLandingPhoto from "@/public/restaurant/space-neon-landing.webp";

export const heroImage = heroPhoto;
export const heroMobileImage = heroMobilePhoto;
export const dishes = menuImages;
export const ambienceImages: { src: string; alt: LocalizedText; objectPosition?: string }[] = [
  {
    src: diningTablesPhoto.src,
    objectPosition: "50% 65%",
    alt: {
      en: "Dining room with cream seating, pendant lights and tables set with pale blue bowls",
      pt: "Sala de jantar com assentos em tons creme, candeeiros suspensos e mesas postas com tigelas azul-claro",
    },
  },
  {
    src: diningBanquettePhoto.src,
    objectPosition: "50% 65%",
    alt: {
      en: "Dining corner with a cream banquette, hanging scrolls and an illuminated bonsai ornament",
      pt: "Recanto da sala com um banco corrido em tom creme, pinturas suspensas e um bonsai decorativo iluminado",
    },
  },
  {
    src: neonLandingPhoto.src,
    alt: {
      en: "Neon signs with Chinese characters above a red lantern and potted plants",
      pt: "Letreiros de néon com caracteres chineses sobre uma lanterna vermelha e plantas em vaso",
    },
  },
  {
    src: fanWallPhoto.src,
    alt: {
      en: "Decorative folding fans on the wall beside neon signs",
      pt: "Leques decorativos na parede junto aos letreiros de néon",
    },
  },
  {
    src: "/restaurant/space-stairway.webp",
    objectPosition: "48% 56%",
    alt: {
      en: "Warmly lit steps with wood panelling, plants and red lantern decorations",
      pt: "Degraus com iluminação quente, painéis de madeira, plantas e decorações de lanternas vermelhas",
    },
  },
  {
    src: koiLightsPhoto.src,
    objectPosition: "50% 67%",
    alt: {
      en: "Two illuminated wooden koi mounted on a dark wall",
      pt: "Duas carpas koi de madeira iluminadas numa parede escura",
    },
  },
  {
    src: christmasTreePhoto.src,
    alt: {
      en: "Christmas tree with a red star, colourful ornaments and wrapped presents",
      pt: "Árvore de Natal com uma estrela vermelha, enfeites coloridos e presentes embrulhados",
    },
  },
  {
    src: "/restaurant/space-bonsai-detail.webp",
    objectPosition: "50% 50%",
    alt: {
      en: "Illuminated circular ornament with a miniature tree, ceramic mountains and a seated figure",
      pt: "Peça decorativa circular iluminada com uma árvore em miniatura, montanhas de cerâmica e uma figura sentada",
    },
  },
  {
    src: lanternEntrancePhoto.src,
    alt: {
      en: "Red lanterns hanging above the restaurant entrance",
      pt: "Lanternas vermelhas suspensas sobre a entrada do restaurante",
    },
  },
];
