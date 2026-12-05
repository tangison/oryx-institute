export const STORY_MEDIA = {
  pavilion: "/images/oryx/oryx-pavilion.jpg",
  oryxTwilight: "/images/oryx/oryx-twilight.jpg",
  oryxField: "/images/oryx/oryx-plains.jpg",
  practiceDesk: "/images/oryx/oryx-practice-desk.jpg",
  researchMineral: "/images/oryx/oryx-research-mineral.jpg",
  monographFolio: "/images/oryx/oryx-monograph-folio.jpg",
  courtyard: "/images/oryx/oryx-courtyard.jpg",
  correspondenceTray: "/images/oryx/oryx-correspondence-tray.jpg",
  fieldSurvey: "/images/oryx/oryx-field-survey.jpg",
  venturesSpace: "/images/oryx/oryx-ventures-space.jpg",
  archiveFolio: "/images/oryx/oryx-archive-folio.jpg",
  minimalSunlightWall: "/images/oryx/oryx-minimal-sunlight.jpg",
  minimalBasaltVoid: "/images/oryx/oryx-minimal-basalt.jpg",
  minimalStoneLedge: "/images/oryx/oryx-minimal-ledge.jpg",
  minimalTravertineBowl: "/images/oryx/oryx-minimal-bowl.jpg",
  minimalPlasterArch: "/images/oryx/oryx-minimal-arch.jpg",
  minimalDesertTerrace: "/images/oryx/oryx-minimal-terrace.jpg",
  brandLetterhead: "/images/oryx/oryx-brand-letterhead.jpg",
  brandNotecard: "/images/oryx/oryx-brand-notecard.jpg",
  specimenSeal: "/images/oryx/oryx-specimen-seal.jpg",
  specimenMonograph: "/images/oryx/oryx-specimen-monograph.jpg",
} as const;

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
