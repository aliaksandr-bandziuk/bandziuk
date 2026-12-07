// LINK STUB, not a page fixture. The PL Warsaw SEO page was published before
// create-landing.cjs (old service template) and is not rebuilt from this file.
// It exists only so that
//   node scripts/create-landing.cjs --fixtures pozycjonowanie-warszawa.en,pozycjonowanie-warszawa.pl,pozycjonowanie-warszawa.ru --add-languages
// recognises the published PL version (id + address match → «Kept as
// published») and adds the new EN page to its translation metadata.
// Not listed in registry.ts on purpose.
export const pozycjonowanieWarszawaPlStub = {
  lang: "pl",
  group: "pozycjonowanie-warszawa",
  slug: "pozycjonowanie-stron-warszawa",
  contentBlocks: [],
};
