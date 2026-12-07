export const STORY_MEDIA = {
  pavilion: "/images/plates/namib-dunes-mainframe.webp",
  oryxPlains: "/images/oryx/oryx-plains.webp",
  oryxStudioShowreel: "/images/studio/oryx-studio-showreel.webp",
  oryxInstitutePlate: "/images/studio/oryx-institute-plate.webp",
  namibiaHorizonCollage: "/images/studio/namibia-horizon-collage.webp",
  skeletonCoastShipwreck: "/images/studio/skeleton-coast-shipwreck.webp",
  desertLodgeMonograph: "/images/studio/desert-lodge-monograph.webp",
  intelligenceComputeCollage: "/images/studio/intelligence-compute-collage.webp",
  namibianArchitectureStaff: "/images/studio/namibian-architecture-staff.webp",
  damaraStrataMainframe: "/images/plates/damara-strata-mainframe.webp",
  servicemanTubesCompass: "/images/plates/serviceman-tubes-compass.webp",
  namibiaArtifactsVertical: "/images/plates/namibia-artifacts-vertical.webp",
  crtMonolithMonograph: "/images/plates/crt-monolith-monograph.webp",
  oryxNotecardDunes: "/images/plates/oryx-notecard-dunes.webp",
  oryxNamingHardware: "/images/plates/oryx-naming-hardware.webp",
} as const;

export const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/plates/damara-strata-mainframe.webp": { width: 1376, height: 768 },
  "/images/plates/namib-dunes-mainframe.webp": { width: 1376, height: 768 },
  "/images/plates/namibia-artifacts-vertical.webp": { width: 896, height: 1200 },
  "/images/plates/crt-monolith-monograph.webp": { width: 1024, height: 1024 },
  "/images/plates/serviceman-tubes-compass.webp": { width: 1200, height: 896 },
  "/images/plates/oryx-notecard-dunes.webp": { width: 1200, height: 670 },
  "/images/plates/oryx-naming-hardware.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-plains.webp": { width: 1376, height: 768 },
  "/images/founder/tangi-founder-editorial-crop.webp": { width: 607, height: 720 },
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
    id: "namibia-horizon-collage",
    src: STORY_MEDIA.namibiaHorizonCollage,
    alt: {
      en: "Warm Namib desert dune horizon layered with torn ochre contour paper, an engraved mariner's compass rose, distant oryx silhouette and burnt sienna sun",
      af: "Warm Namib-woestynduinhorison op geskeurde oker kontoerpapier met 'n kompasroos, versteekte oriks op die duin en gebrande sienna-son",
    },
    caption: {
      en: "Namib dune horizon and compass survey plate",
      af: "Namibduin-horison en kompas-opnameplaat",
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
    id: "oryx-plains",
    src: STORY_MEDIA.oryxPlains,
    alt: {
      en: "Pen-and-ink botanical illustration of a standing Namibian oryx on warm cream ledger grid paper with a torn sage band and golden ochre sun circle",
      af: "Pen-en-ink-tekening van 'n staande Namibiese oriks op warm roomruitjespapier met 'n geskeurde saliegroen strook en oker sonskyf",
    },
    caption: {
      en: "Oryx botanical elevation on ledger grid",
      af: "Oriks-botaniese studie op argiefrooster",
    },
  },
  {
    id: "skeleton-coast-shipwreck",
    src: STORY_MEDIA.skeletonCoastShipwreck,
    alt: {
      en: "Namibian coastal monograph pairing a monochrome Skeleton Coast vessel with classical facade elevations and terracotta geometry",
      af: "Namibiese kusmonografie met 'n Skedelkus-skip, klassieke argitektuurtekening en okersirkels op grafiekpapier",
    },
    caption: {
      en: "Coastal survey and architectural heritage plate",
      af: "Kusopname en argitektuur-erfenisplaat",
    },
  },
];
