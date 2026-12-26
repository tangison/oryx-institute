export const STORY_MEDIA = {
  // Plain & ultra-minimalist Oryx, Namib desert, spa and studio photography
  oryxPlains: "/images/oryx/oryx-plains.webp",
  oryxTwilight: "/images/oryx/oryx-twilight.webp",
  oryxDuneFooter: "/images/oryx/oryx-sossusvlei-crest.webp",
  oryxMinimalArch: "/images/oryx/oryx-minimal-arch.webp",
  oryxMinimalBowl: "/images/oryx/oryx-minimal-bowl.webp",
  oryxMinimalLedge: "/images/oryx/oryx-minimal-ledge.webp",
  oryxPavilion: "/images/oryx/oryx-pavilion.webp",
  oryxPracticeDesk: "/images/oryx/oryx-practice-desk.webp",
  oryxFieldSurvey: "/images/oryx/oryx-field-survey.webp",
  oryxMonographFolio: "/images/oryx/oryx-monograph-folio.webp",
  oryxArchiveFolio: "/images/oryx/oryx-archive-folio.webp",
  oryxCorrespondenceTray: "/images/oryx/oryx-correspondence-tray.webp",
  oryxVenturesSpace: "/images/oryx/oryx-ventures-space.webp",
  spaMinimalLinenStone: "/images/stories/spa-minimal-linen-stone.webp",
  oryxSpecimenSeal: "/images/oryx/oryx-specimen-seal.webp",

  // Oryx-branded editorial photography starring Tangi, Paulus & Johannes
  oryxHeroLeadership: "/images/editorial/oryx-hero-leadership.webp",
  oryxPaulusResearch: "/images/editorial/oryx-paulus-research.webp",
  oryxJohannesCounsel: "/images/editorial/oryx-johannes-counsel.webp",
  oryxTeamRoundtable: "/images/editorial/oryx-team-roundtable.webp",
  oryxBrandedArchive: "/images/editorial/oryx-branded-archive.webp",
  oryxPaulusJohannesField: "/images/editorial/oryx-paulus-johannes-field.webp",

  // Complementary founder & Namibian field documentary plates
  founderWindhoekStudio: "/images/editorial/founder-windhoek-studio.webp",
  founderOwnersDesk: "/images/editorial/founder-owners-desk.webp",
  founderFieldCampus: "/images/editorial/founder-field-campus.webp",
  namibianResearchTeam: "/images/editorial/namibian-research-team.webp",
  namibianCoastalSurvey: "/images/editorial/namibian-coastal-survey.webp",
  namibianCraftVentures: "/images/editorial/namibian-craft-ventures.webp",
} as const;

export const IMAGE_DIMENSIONS: Record<string, { width: number; height: number }> = {
  "/images/founder/tangi-founder-editorial-crop.webp": { width: 720, height: 917 },
  "/images/editorial/oryx-hero-leadership.webp": { width: 1376, height: 768 },
  "/images/editorial/oryx-paulus-research.webp": { width: 1200, height: 896 },
  "/images/editorial/oryx-johannes-counsel.webp": { width: 1200, height: 896 },
  "/images/editorial/oryx-team-roundtable.webp": { width: 1376, height: 768 },
  "/images/editorial/oryx-branded-archive.webp": { width: 1200, height: 896 },
  "/images/editorial/oryx-paulus-johannes-field.webp": { width: 1200, height: 896 },
  "/images/editorial/founder-windhoek-studio.webp": { width: 1376, height: 768 },
  "/images/editorial/founder-owners-desk.webp": { width: 1200, height: 896 },
  "/images/editorial/founder-field-campus.webp": { width: 1200, height: 896 },
  "/images/editorial/namibian-research-team.webp": { width: 1200, height: 896 },
  "/images/editorial/namibian-coastal-survey.webp": { width: 1200, height: 896 },
  "/images/editorial/namibian-craft-ventures.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-archive-folio.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-correspondence-tray.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-sossusvlei-crest.webp": { width: 1455, height: 663 },
  "/images/oryx/oryx-field-survey.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-minimal-arch.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-bowl.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-minimal-ledge.webp": { width: 896, height: 1200 },
  "/images/oryx/oryx-monograph-folio.webp": { width: 1200, height: 896 },
  "/images/oryx/oryx-pavilion.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-plains.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-practice-desk.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-specimen-seal.webp": { width: 1024, height: 1024 },
  "/images/oryx/oryx-twilight.webp": { width: 1376, height: 768 },
  "/images/oryx/oryx-ventures-space.webp": { width: 1200, height: 896 },
  "/images/stories/spa-minimal-linen-stone.webp": { width: 1376, height: 768 },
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
    id: "oryx-hero-leadership",
    src: STORY_MEDIA.oryxHeroLeadership,
    alt: {
      en: "Limestone and concrete research institute colonnade in Windhoek with a deep oxblood doorway recessed beneath late-afternoon sunlight and distant Khomas Hochland hills",
      af: "Kalksteen- en betonsuilgang van ’n navorsingsinstituut in Windhoek met ’n diep maroen deur in laatmiddagson voor die Khomas Hochland-heuwels",
    },
    caption: {
      en: "Windhoek institute architecture",
      af: "Windhoek-instituutargitektuur",
    },
  },
  {
    id: "founder-windhoek-studio",
    src: STORY_MEDIA.founderWindhoekStudio,
    alt: {
      en: "Minimalist Windhoek studio interior with wide steel-framed windows overlooking arid Namibian hills, a natural oak bench, ceramic vessel, and cream folder",
      af: "Minimalistiese Windhoek-ateljee-interieur met wye staalvensters oor droë Namibiese heuwels, ’n eikebank, keramiekvaas en roomkleurige omslag",
    },
    caption: {
      en: "Windhoek practice studio",
      af: "Windhoek-praktykateljee",
    },
  },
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
