export const STORY_MEDIA = {
  pavilion: "/images/oryx/oryx-pavilion.webp",
  oryxTwilight: "/images/oryx/oryx-twilight.webp",
  oryxField: "/images/oryx/oryx-plains.webp",
  practiceDesk: "/images/oryx/oryx-practice-desk.webp",
  researchMineral: "/images/oryx/oryx-research-mineral.webp",
  monographFolio: "/images/oryx/oryx-monograph-folio.webp",
  courtyard: "/images/oryx/oryx-courtyard.webp",
  correspondenceTray: "/images/oryx/oryx-correspondence-tray.webp",
  fieldSurvey: "/images/oryx/oryx-field-survey.webp",
  venturesSpace: "/images/oryx/oryx-ventures-space.webp",
  archiveFolio: "/images/oryx/oryx-archive-folio.webp",
  minimalSunlightWall: "/images/oryx/oryx-minimal-sunlight.webp",
  minimalBasaltVoid: "/images/oryx/oryx-minimal-basalt.webp",
  minimalStoneLedge: "/images/oryx/oryx-minimal-ledge.webp",
  minimalTravertineBowl: "/images/oryx/oryx-minimal-bowl.webp",
  minimalPlasterArch: "/images/oryx/oryx-minimal-arch.webp",
  minimalDesertTerrace: "/images/oryx/oryx-minimal-terrace.webp",
  brandLetterhead: "/images/oryx/oryx-brand-letterhead.webp",
  brandNotecard: "/images/oryx/oryx-brand-notecard.webp",
  specimenSeal: "/images/oryx/oryx-specimen-seal.webp",
  specimenMonograph: "/images/oryx/oryx-specimen-monograph.webp",
} as const;

export const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/oryx/oryx-archive-folio.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-brand-letterhead.webp": { width: 1200, height: 670 },
  "/images/oryx/oryx-brand-notecard.webp": { width: 1200, height: 670 },
  "/images/oryx/oryx-correspondence-tray.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-courtyard.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-field-survey.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-minimal-arch.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-basalt.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-bowl.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-ledge.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-sunlight.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-minimal-terrace.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-monograph-folio.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-pavilion.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-plains.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-practice-desk.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-research-mineral.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-specimen-monograph.webp": { width: 1024, height: 1024 },
  "/images/oryx/oryx-specimen-seal.webp": { width: 1024, height: 1024 },
  "/images/oryx/oryx-twilight.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-ventures-space.webp": { width: 1200, height: 896 },
  "/images/founder/tangi-founder-editorial-crop.webp": { width: 607, height: 720 },
};

export interface HeroSlide {
  id: string;
  src: string;
  alt: {
    en: string;
    af: string;
  };
  caption: {
    en: string;
    af: string;
  };
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "pavilion",
    src: STORY_MEDIA.pavilion,
    alt: {
      en: "Sunlit limestone and glass architectural pavilion of Oryx Institute",
      af: "Kalksteen- en glaspaviljoen van Oryx Instituut in sonlig",
    },
    caption: {
      en: "Limestone and glass pavilion, Windhoek",
      af: "Kalksteen- en glaspaviljoen, Windhoek",
    },
  },
  {
    id: "oryx-twilight",
    src: STORY_MEDIA.oryxTwilight,
    alt: {
      en: "Wild Namibian gemsbok oryx standing alert across open gravel plains at dusk",
      af: "Wilde Namibiese oriks op 'n oop gruisvlakte in die skemerlig",
    },
    caption: {
      en: "Oryx on Namibian gravel plains",
      af: "Oriks op Namibiese gruisvlaktes",
    },
  },
  {
    id: "courtyard",
    src: STORY_MEDIA.courtyard,
    alt: {
      en: "Minimal limestone colonnade and recessed courtyard in afternoon Namibian sunlight",
      af: "Minimale kalksteensuilgang en binnehof in Namibiese middagson",
    },
    caption: {
      en: "Limestone colonnade and quiet courtyard",
      af: "Kalksteensuilgang en stil binnehof",
    },
  },
  {
    id: "oryx-field",
    src: STORY_MEDIA.oryxField,
    alt: {
      en: "Namibian gemsbok oryx standing composed across clear gravel plains before distant mountain ridges",
      af: "Namibiese oriks wat stil op oop gruisvlaktes voor verre berge staan",
    },
    caption: {
      en: "Gemsbok on Namibian plains",
      af: "Oriks op Namibiese vlaktes",
    },
  },
];
