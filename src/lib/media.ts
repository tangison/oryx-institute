export const STORY_MEDIA = {
  pavilion: "/images/plates/namib-dunes-mainframe.webp",
  oryxTwilight: "/images/plates/twilight-dunes-hardware.webp",
  oryxField: "/images/oryx/oryx-plains.webp",
  practiceDesk: "/images/plates/serviceman-switchboard-artifacts.webp",
  researchMineral: "/images/plates/artifacts-strata-mainframe.webp",
  monographFolio: "/images/plates/microcomputer-dunes-folio.webp",
  courtyard: "/images/plates/damara-strata-mainframe.webp",
  correspondenceTray: "/images/plates/kolmanskop-correspondence.webp",
  fieldSurvey: "/images/plates/damara-artifacts-survey.webp",
  venturesSpace: "/images/plates/desert-outpost-dunes.webp",
  archiveFolio: "/images/plates/kolmanskop-mainframe-folio.webp",
  minimalSunlightWall: "/images/plates/serviceman-coast-sunlight.webp",
  minimalBasaltVoid: "/images/plates/namibia-artifacts-vertical.webp",
  minimalStoneLedge: "/images/plates/eniac-dunes-seal.webp",
  minimalTravertineBowl: "/images/plates/artifacts-quartet-seal.webp",
  minimalPlasterArch: "/images/plates/serviceman-arch-dunes.webp",
  minimalDesertTerrace: "/images/plates/damara-terrace-hardware.webp",
  brandLetterhead: "/images/plates/oryx-letterhead-strata.webp",
  brandNotecard: "/images/plates/oryx-notecard-dunes.webp",
  specimenSeal: "/images/plates/oryx-wax-seal-specimen.webp",
  specimenMonograph: "/images/plates/crt-monolith-monograph.webp",
  oryxStudioShowreel: "/images/studio/oryx-studio-showreel.webp",
  oryxInstitutePlate: "/images/studio/oryx-institute-plate.webp",
  skeletonCoastShipwreck: "/images/studio/skeleton-coast-shipwreck.webp",
  desertLodgeMonograph: "/images/studio/desert-lodge-monograph.webp",
  namibianArchitectureStaff: "/images/studio/namibian-architecture-staff.webp",
  aiMindBlueprint: "/images/plates/serviceman-tubes-compass.webp",
  namibiaHorizonCollage: "/images/studio/namibia-horizon-collage.webp",
  intelligenceComputeCollage: "/images/studio/intelligence-compute-collage.webp",
  studioNamingCollage: "/images/plates/oryx-naming-hardware.webp",
} as const;

export const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/plates/kolmanskop-mainframe-folio.webp": { width: 1200, height: 896 },
  "/images/plates/oryx-letterhead-strata.webp": { width: 1200, height: 670 },
  "/images/plates/oryx-notecard-dunes.webp": { width: 1200, height: 670 },
  "/images/plates/kolmanskop-correspondence.webp": { width: 1200, height: 896 },
  "/images/plates/damara-strata-mainframe.webp": { width: 1376, height: 768 },
  "/images/plates/damara-artifacts-survey.webp": { width: 1200, height: 896 },
  "/images/plates/serviceman-arch-dunes.webp": { width: 896, height: 1200 },
  "/images/plates/namibia-artifacts-vertical.webp": { width: 896, height: 1200 },
  "/images/plates/artifacts-quartet-seal.webp": { width: 896, height: 1200 },
  "/images/plates/eniac-dunes-seal.webp": { width: 896, height: 1200 },
  "/images/plates/serviceman-coast-sunlight.webp": { width: 1376, height: 768 },
  "/images/plates/damara-terrace-hardware.webp": { width: 1376, height: 768 },
  "/images/plates/microcomputer-dunes-folio.webp": { width: 1200, height: 896 },
  "/images/plates/namib-dunes-mainframe.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-plains.webp": { width: 1376, height: 768 },
  "/images/plates/serviceman-switchboard-artifacts.webp": { width: 1376, height: 768 },
  "/images/plates/artifacts-strata-mainframe.webp": { width: 1200, height: 896 },
  "/images/plates/crt-monolith-monograph.webp": { width: 1024, height: 1024 },
  "/images/plates/oryx-wax-seal-specimen.webp": { width: 1024, height: 1024 },
  "/images/plates/twilight-dunes-hardware.webp": { width: 1376, height: 768 },
  "/images/plates/desert-outpost-dunes.webp": { width: 1200, height: 896 },
  "/images/founder/tangi-founder-editorial-crop.webp": { width: 607, height: 720 },
  "/images/plates/serviceman-tubes-compass.webp": { width: 1200, height: 896 },
  "/images/studio/desert-lodge-monograph.webp": { width: 1200, height: 896 },
  "/images/studio/intelligence-compute-collage.webp": { width: 1200, height: 670 },
  "/images/studio/namibia-horizon-collage.webp": { width: 1200, height: 896 },
  "/images/studio/namibian-architecture-staff.webp": { width: 1200, height: 896 },
  "/images/studio/oryx-institute-plate.webp": { width: 1200, height: 896 },
  "/images/studio/oryx-studio-showreel.webp": { width: 1280, height: 714 },
  "/images/studio/skeleton-coast-shipwreck.webp": { width: 1280, height: 714 },
  "/images/plates/oryx-naming-hardware.webp": { width: 1200, height: 896 },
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
    id: "oryx-studio-showreel",
    src: STORY_MEDIA.oryxStudioShowreel,
    alt: {
      en: "Archival collage of a Namibian oryx crossing from torn cerulean blue paper onto grid ledger beneath terracotta and celadon geometry",
      af: "Argiefcollage van 'n Namibiese oriks wat oor geskeurde seruleumblou papier na 'n grafiekrooster stap met terracotta- en seladonvorms",
    },
    caption: {
      en: "Oryx and geometry editorial plate",
      af: "Oriks- en meetkunde-redaksieplaat",
    },
  },
  {
    id: "pavilion",
    src: STORY_MEDIA.pavilion,
    alt: {
      en: "Tactile collage pairing terracotta Sossusvlei Namib dunes and Dead Vlei acacias against torn cerulean sky with a 1950s patch-cord mainframe and colourful risograph discs",
      af: "Taktele papiercollage wat rooi Sossusvlei-duine en Dooievlei-doringbome teen geskeurde seruleumblou lug met 'n 1950's-rekenaarrak en risograafskywe kombineer",
    },
    caption: {
      en: "Namib dunes and mainframe compute collage",
      af: "Namibduine- en rekenaarstelsel-collage",
    },
  },
  {
    id: "skeleton-coast-shipwreck",
    src: STORY_MEDIA.skeletonCoastShipwreck,
    alt: {
      en: "Namibian coastal monograph pairing a monochrome Skeleton Coast vessel with classical façade elevations and ochre geometry",
      af: "Namibiese kusmonografie met 'n Skedelkus-skip, klassieke argitektuurtekening en okersirkels op grafiekpapier",
    },
    caption: {
      en: "Coastal survey and architectural heritage plate",
      af: "Kusopname en argitektuur-erfenisplaat",
    },
  },
  {
    id: "oryx-twilight",
    src: STORY_MEDIA.oryxTwilight,
    alt: {
      en: "Twilight Sossusvlei red dunes, Dead Vlei trees and vintage ENIAC dials beside a 1970s desktop CRT microcomputer, granite monolith and desert outpost",
      af: "Skemerrooi Sossusvlei-duine, Dooievlei-bome en argiefskakels naas 'n 1970's-rekenaar, granietmonoliet en woestynbuitepos",
    },
    caption: {
      en: "Twilight dunes and desert hardware plate",
      af: "Skemerduine- en hardeware-argiefplaat",
    },
  },
  {
    id: "courtyard",
    src: STORY_MEDIA.courtyard,
    alt: {
      en: "Damara geological strata survey map layered with red Namib dunes, reel-to-reel magnetic tape computers, CRT microcomputer and brass drafting triangles",
      af: "Damara-geologiese kaart met rooi Namibduine, magneetband-hoofrekenaars, skermrekenaar en geelkoper-teken driehoeke",
    },
    caption: {
      en: "Damara geology and magnetic-tape survey plate",
      af: "Damara-geologie en rekenaar-opnameplaat",
    },
  },
];
