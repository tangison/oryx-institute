/**
 * Source-led orientation notes for the Namibian institutions the founder
 * asked Oryx to acknowledge. These are not rankings, reviews or claims
 * of affiliation. Each summary names only what the linked public source
 * makes visible and leaves current programmes, admissions and status to
 * the institution itself.
 */
export type ComparisonInstitution = {
  slug: "unam" | "nust" | "ium" | "nimt" | "nbs";
  name: string;
  officialUrl: string;
  sourceLabel: string;
  sourceLabelAf: string;
  publicWork: string;
  publicWorkAf: string;
  thanks: string;
  thanksAf: string;
};

export const comparisonInstitutions: readonly ComparisonInstitution[] = [
  {
    slug: "unam",
    name: "University of Namibia (UNAM)",
    officialUrl: "https://www.unam.edu.na/prospectuses/",
    sourceLabel: "UNAM prospectuses",
    sourceLabelAf: "UNAM-prospektusse",
    publicWork:
      "UNAM publishes prospectuses and programme guidance across its schools, alongside admissions resources.",
    publicWorkAf:
      "UNAM publiseer prospektusse en programriglyne oor sy skole heen, saam met toelatingshulpbronne.",
    thanks:
      "For making national higher-education routes and prospectuses visible to the public.",
    thanksAf:
      "Vir die sigbaarmaking van nasionale hoëronderwysroetes en prospektusse vir die publiek.",
  },
  {
    slug: "nust",
    name: "Namibia University of Science and Technology (NUST)",
    officialUrl: "https://www.nust.na/postgraduate-research-hub",
    sourceLabel: "NUST Postgraduate & Research Hub",
    sourceLabelAf: "NUST se nagraadse en navorsingsentrum",
    publicWork:
      "NUST’s Postgraduate & Research Hub publishes postgraduate programmes, admissions, funding, support and research-and-innovation information.",
    publicWorkAf:
      "NUST se nagraadse en navorsingsentrum publiseer inligting oor nagraadse programme, toelating, befondsing, ondersteuning en navorsing en innovasie.",
    thanks:
      "For making research, innovation and postgraduate support legible to people building their next step.",
    thanksAf:
      "Vir die duidelike sigbaarmaking van navorsing, innovasie en nagraadse ondersteuning vir mense wat hul volgende stap bou.",
  },
  {
    slug: "ium",
    name: "International University of Management (IUM)",
    officialUrl: "https://www.ium.edu.na/study-at-ium/",
    sourceLabel: "IUM study routes",
    sourceLabelAf: "IUM-studieroetes",
    publicWork:
      "IUM publishes undergraduate, postgraduate and short-course study routes, with admissions material and stated on-campus, online and hybrid study modes.",
    publicWorkAf:
      "IUM publiseer voor- en nagraadse sowel as kortkursus-studieroetes, met toelatingsmateriaal en aangeduide kampus-, aanlyn- en hibriede studiewyses.",
    thanks:
      "For setting out study choices and practical access routes for learners across Namibia.",
    thanksAf:
      "Vir die uiteensetting van studie-opsies en praktiese toegangsroetes vir leerders regoor Namibië.",
  },
  {
    slug: "nimt",
    name: "Namibian Institute of Mining and Technology (NIMT)",
    officialUrl: "https://www.nimtnam.com/",
    sourceLabel: "NIMT official site",
    sourceLabelAf: "NIMT se amptelike webwerf",
    publicWork:
      "NIMT publishes vocational and trade-training information. Its official site states that the institution and its courses are fully accredited with the NQA.",
    publicWorkAf:
      "NIMT publiseer inligting oor beroeps- en ambagsopleiding. Sy amptelike webwerf verklaar dat die instelling en sy kursusse ten volle deur die NQA geakkrediteer is.",
    thanks:
      "For showing the dignity of practical trade learning, industry exposure and technical craft.",
    thanksAf:
      "Vir die bewys van die waardigheid van praktiese ambagsleer, bedryfsblootstelling en tegniese vakmanskap.",
  },
  {
    slug: "nbs",
    name: "Namibia Business School (NBS)",
    officialUrl: "https://www.nbs.edu.na/about-us/",
    sourceLabel: "NBS about page",
    sourceLabelAf: "NBS se oor-bladsy",
    publicWork:
      "NBS says it is a school under UNAM’s Faculty of Commerce, Management and Law, established to deliver business education to the Namibian market.",
    publicWorkAf:
      "NBS verklaar dat dit ’n skool onder UNAM se Fakulteit van Handel, Bestuur en Regte is, gestig om besigheidsopleiding aan die Namibiese mark te lewer.",
    thanks:
      "For sustaining a public business-education route and a practical conversation about leadership, accountability and work.",
    thanksAf:
      "Vir die handhawing van ’n openbare besigheidsopleidingsroete en ’n praktiese gesprek oor leierskap, aanspreeklikheid en werk.",
  },
] as const;

export function getComparisonInstitution(slug: string | undefined) {
  return comparisonInstitutions.find((institution) => institution.slug === slug);
}
