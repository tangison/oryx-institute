import test from "node:test";
import assert from "node:assert/strict";
import { searchEntries, type SearchEntry } from "./search";

const SAMPLE: SearchEntry[] = [
  {
    id: "en-research",
    path: "/research",
    locale: "en",
    group: "Research",
    title: "Namibian Market Research and Research Notes",
    excerpt: "Published notes on Namibia's working realities and youth employment.",
    keywords: "NTA levy 38 percent polytechnic",
  },
  {
    id: "en-spa",
    path: "/ventures/corner-spa",
    locale: "en",
    group: "Ventures",
    title: "Corner Spa Venture in Windhoek",
    excerpt: "Wellness and service operations with Mendozer Investments.",
    keywords: "massage nails waxing",
  },
  {
    id: "af-spa",
    path: "/af/ventures/corner-spa",
    locale: "af",
    group: "Ondernemings",
    title: "Corner Spa-onderneming in Windhoek",
    excerpt: "Welstand en diensbedrywighede saam met Mendozer Investments.",
    keywords: "massering naels",
  },
];

test("searchEntries returns empty list for blank query", () => {
  assert.deepEqual(searchEntries(SAMPLE, "   ", "en"), []);
});

test("searchEntries scopes by locale and ranks title matches highest", () => {
  const enResults = searchEntries(SAMPLE, "Corner Spa", "en");
  assert.equal(enResults.length, 1);
  assert.equal(enResults[0].path, "/ventures/corner-spa");

  const afResults = searchEntries(SAMPLE, "Corner Spa", "af");
  assert.equal(afResults.length, 1);
  assert.equal(afResults[0].path, "/af/ventures/corner-spa");
});

test("searchEntries matches multi-word queries across keywords", () => {
  const results = searchEntries(SAMPLE, "NTA 38", "en");
  assert.equal(results.length, 1);
  assert.equal(results[0].path, "/research");
});

test("searchEntries matches ASCII queries against entries with diacritics", () => {
  const accented: SearchEntry[] = [
    {
      id: "af-nam",
      path: "/af/research",
      locale: "af",
      group: "Navorsing",
      title: "Navorsing in Namibië",
      excerpt: "Primêre marknavorsing vir besighede.",
      keywords: "veldwerk",
    },
  ];
  const byTitle = searchEntries(accented, "namibie", "af");
  assert.equal(byTitle.length, 1);
  assert.equal(byTitle[0].path, "/af/research");

  const byExcerpt = searchEntries(accented, "primere", "af");
  assert.equal(byExcerpt.length, 1);
});
