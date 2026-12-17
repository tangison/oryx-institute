export const STORY_MEDIA = {
  // Plain & ultra-minimalist Oryx, Namib desert, spa and studio photography
  oryxPlains: "/images/oryx/oryx-plains.webp",
  oryxTwilight: "/images/oryx/oryx-twilight.webp",
  oryxDuneFooter: "/images/oryx/oryx-dune-footer.webp",
  oryxMinimalHorizon: "/images/stories/oryx-minimal-horizon.webp",
  oryxMinimalArch: "/images/oryx/oryx-minimal-arch.webp",
  oryxMinimalBowl: "/images/oryx/oryx-minimal-bowl.webp",
  oryxMinimalLedge: "/images/oryx/oryx-minimal-ledge.webp",
  oryxPavilion: "/images/oryx/oryx-pavilion.webp",
  oryxCourtyard: "/images/oryx/oryx-courtyard.webp",
  oryxPracticeDesk: "/images/oryx/oryx-practice-desk.webp",
  oryxFieldSurvey: "/images/oryx/oryx-field-survey.webp",
  oryxMonographFolio: "/images/oryx/oryx-monograph-folio.webp",
  oryxArchiveFolio: "/images/oryx/oryx-archive-folio.webp",
  oryxResearchMineral: "/images/oryx/oryx-research-mineral.webp",
  oryxCorrespondenceTray: "/images/oryx/oryx-correspondence-tray.webp",
  oryxVenturesSpace: "/images/oryx/oryx-ventures-space.webp",
  spaMinimalLinenStone: "/images/stories/spa-minimal-linen-stone.webp",
  oryxBrandNotecard: "/images/oryx/oryx-brand-notecard.webp",
  oryxBrandLetterhead: "/images/oryx/oryx-brand-letterhead.webp",
  oryxSpecimenMonograph: "/images/oryx/oryx-specimen-monograph.webp",
  oryxSpecimenSeal: "/images/oryx/oryx-specimen-seal.webp",

  // Tangison archival craft collages & human/student storytelling plates
  oryxStudioShowreel: "/images/studio/oryx-studio-showreel.webp",
  oryxInstitutePlate: "/images/studio/oryx-institute-plate.webp",
  namibiaHorizonCollage: "/images/studio/namibia-horizon-collage.webp",
  skeletonCoastShipwreck: "/images/studio/skeleton-coast-shipwreck.webp",
  namibianArchitectureStaff: "/images/studio/namibian-architecture-staff.webp",
  intelligenceComputeCollage: "/images/studio/intelligence-compute-collage.webp",
  desertLodgeMonograph: "/images/studio/desert-lodge-monograph.webp",
  studentVentureWorkshop: "/images/stories/student-venture-workshop.webp",
  studentMarketFieldwork: "/images/stories/student-market-fieldwork.webp",
  counselRoundtableStudy: "/images/stories/counsel-roundtable-study.webp",
  servicemanTubesCompass: "/images/plates/serviceman-tubes-compass.webp",
  namibiaArtifactsVertical: "/images/plates/namibia-artifacts-vertical.webp",
  crtMonolithMonograph: "/images/plates/crt-monolith-monograph.webp",
} as const;

export const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/founder/tangi-founder-editorial-crop.webp": { width: 607, height: 720 },
  "/images/oryx/oryx-archive-folio.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-brand-letterhead.webp": { width: 1200, height: 670 },
  "/images/oryx/oryx-brand-notecard.webp": { width: 1200, height: 670 },
  "/images/oryx/oryx-correspondence-tray.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-courtyard.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-dune-footer.webp": { width: 1920, height: 1072 },
  "/images/oryx/oryx-field-survey.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-minimal-arch.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-bowl.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-ledge.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-monograph-folio.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-pavilion.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-plains.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-practice-desk.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-research-mineral.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-specimen-monograph.webp": { width: 1024, height: 1024 },
  "/images/oryx/oryx-specimen-seal.webp": { width: 1024, height: 1024 },
  "/images/oryx/oryx-twilight.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-ventures-space.webp": { width: 1200, height: 896 },
  "/images/plates/crt-monolith-monograph.webp": { width: 1024, height: 1024 },
  "/images/plates/namibia-artifacts-vertical.webp": { width: 896, height: 1200 },
  "/images/plates/serviceman-tubes-compass.webp": { width: 1200, height: 896 },
  "/images/stories/counsel-roundtable-study.webp": { width: 1200, height: 896 },
  "/images/stories/oryx-minimal-horizon.webp": { width: 1376, height: 768 },
  "/images/stories/spa-minimal-linen-stone.webp": { width: 1376, height: 768 },
  "/images/stories/student-market-fieldwork.webp": { width: 1200, height: 896 },
  "/images/stories/student-venture-workshop.webp": { width: 1200, height: 896 },
  "/images/studio/desert-lodge-monograph.webp": { width: 1200, height: 896 },
  "/images/studio/intelligence-compute-collage.webp": { width: 1200, height: 670 },
  "/images/studio/namibia-horizon-collage.webp": { width: 1200, height: 896 },
  "/images/studio/namibian-architecture-staff.webp": { width: 1200, height: 896 },
  "/images/studio/oryx-institute-plate.webp": { width: 1200, height: 896 },
  "/images/studio/oryx-studio-showreel.webp": { width: 1280, height: 714 },
  "/images/studio/skeleton-coast-shipwreck.webp": { width: 1280, height: 714 },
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
    id: "oryx-plains",
    src: STORY_MEDIA.oryxPlains,
    alt: {
      en: "A lone wild Namibian oryx standing alert on pale gravel Namib desert plains with distant mountain ridges",
      af: "'n Alleen Namibiese oriks wat waaksaam op ligte gruisvlaktes van die Namibwoestyn voor verre bergreekse staan",
    },
    caption: {
      en: "Oryx on open Namib plains",
      af: "Oriks op oop Namibvlaktes",
    },
  },
  {
    id: "oryx-studio-showreel",
    src: STORY_MEDIA.oryxStudioShowreel,
    alt: {
      en: "Archival collage of a Namibian oryx crossing torn cerulean blue paper onto grid ledger beneath terracotta and celadon discs",
      af: "Argiefcollage van 'n Namibiese oriks wat oor geskeurde seruleumblou papier na 'n grafiekrooster stap met terracotta- en seladonvorms",
    },
    caption: {
      en: "Oryx archival geometry plate",
      af: "Oriks-argiefplaat",
    },
  },
  {
    id: "oryx-twilight",
    src: STORY_MEDIA.oryxTwilight,
    alt: {
      en: "A single Namibian oryx standing quietly at twilight before cool violet-slate desert mountains",
      af: "'n Enkele Namibiese oriks wat stil teen skemer voor donker woestynberge staan",
    },
    caption: {
      en: "Oryx at dusk across the gravel flats",
      af: "Oriks teen skemer op die gruisvlakte",
    },
  },
  {
    id: "namibia-horizon-collage",
    src: STORY_MEDIA.namibiaHorizonCollage,
    alt: {
      en: "Warm Namib desert dune horizon layered with torn ochre contour paper, an antique compass rose, distant oryx silhouette and burnt sienna sun",
      af: "Warm Namib-woestynduinhorison op geskeurde oker kontoerpapier met 'n kompasroos, versteekte oriks en gebrande sienna-son",
    },
    caption: {
      en: "Namib dune horizon and compass plate",
      af: "Namibduin-horison en kompasplaat",
    },
  },
  {
    id: "oryx-pavilion",
    src: STORY_MEDIA.oryxPavilion,
    alt: {
      en: "Low-slung limestone desert pavilion set cleanly inside quiet Namibian bushland and sunlit hills",
      af: "Lae kalksteen-woestynpaviljoen rustig tussen Namibiese bosveld en sonverligte heuwels",
    },
    caption: {
      en: "Desert pavilion architecture study",
      af: "Woestynpaviljoen-argitektuurstudie",
    },
  },
];
