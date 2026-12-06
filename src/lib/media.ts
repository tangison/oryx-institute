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
  oryxStudioShowreel: "/images/studio/oryx-studio-showreel.webp",
  oryxInstitutePlate: "/images/studio/oryx-institute-plate.webp",
  skeletonCoastShipwreck: "/images/studio/skeleton-coast-shipwreck.webp",
  desertLodgeMonograph: "/images/studio/desert-lodge-monograph.webp",
  namibianArchitectureStaff: "/images/studio/namibian-architecture-staff.webp",
  aiMindBlueprint: "/images/studio/ai-mind-blueprint.webp",
  namibiaHorizonCollage: "/images/studio/namibia-horizon-collage.webp",
  intelligenceComputeCollage: "/images/studio/intelligence-compute-collage.webp",
  studioNamingCollage: "/images/studio/studio-naming-collage.webp",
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
  "/images/studio/ai-mind-blueprint.webp": { width: 1200, height: 896 },
  "/images/studio/desert-lodge-monograph.webp": { width: 1200, height: 896 },
  "/images/studio/intelligence-compute-collage.webp": { width: 1200, height: 670 },
  "/images/studio/namibia-horizon-collage.webp": { width: 1200, height: 896 },
  "/images/studio/namibian-architecture-staff.webp": { width: 1200, height: 896 },
  "/images/studio/oryx-institute-plate.webp": { width: 1200, height: 896 },
  "/images/studio/oryx-studio-showreel.webp": { width: 1280, height: 714 },
  "/images/studio/skeleton-coast-shipwreck.webp": { width: 1280, height: 714 },
  "/images/studio/studio-naming-collage.webp": { width: 1200, height: 896 },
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
      en: "Warm archival paper collage pairing an ink pavilion elevation with graph paper, torn cerulean sky and a terracotta sun disc",
      af: "Warm argiefpapier-collage met 'n inktekening van 'n paviljoen, grafiekpapier, geskeurde blou lug en 'n terracotta-son",
    },
    caption: {
      en: "Pavilion architectural plate, Windhoek",
      af: "Argitektoniese paviljoenplaat, Windhoek",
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
      en: "Fine ink engraving of Namibian canyon contours on warm cream cotton paper overlaid with halftone dusk terracotta and slate",
      af: "Fyn inkgravure van Namibiese kloofkontoere op roomkleurige katoenpapier met terracotta en skemerleisteen",
    },
    caption: {
      en: "Dry-canyon geological survey plate",
      af: "Geologiese opnameplaat van 'n Namibiese kloof",
    },
  },
  {
    id: "courtyard",
    src: STORY_MEDIA.courtyard,
    alt: {
      en: "Architectural ink drawing of a four-column limestone colonnade paired with graph paper, cerulean tear and warm ochre sun",
      af: "Argitektoniese inktekening van 'n viersuilgang met grafiekpapier, geskeurde blou paneel en okerson",
    },
    caption: {
      en: "Colonnade study and courtyard elevation",
      af: "Suilgangstudie en binnehofaansig",
    },
  },
];
