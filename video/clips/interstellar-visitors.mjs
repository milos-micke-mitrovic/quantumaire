// The three known interstellar objects. Claims from locales/en.json
// (stops.atlas_3i / oumuamua / borisov). Sizes are estimates on the site
// (ʻOumuamua ≈ 400 m long, Borisov ≈ 0.4–1 km → 700 m used, 3I/ATLAS
// ≈ 2.6 km from Hubble); nuclei are drawn as plain discs to scale, not photos
// (the photos show the glowing coma, not the nucleus).
export default function interstellarVisitors({ topic, common }) {
  const atlas = { ...topic("atlas_3i") };
  const oum = { ...topic("oumuamua") };
  const bor = { ...topic("borisov") };
  const rock = { glow: "#9aa3b2", glowEdge: "#3b4150" };
  // The photo is a wide two-panel image; show only its left panel (star field
  // with the comet's track) as a square, via the pair layout's disc crop.
  const field = { ...atlas, shape: "rounded", size: 1, disc: { d: 756, cx: 390, cy: 384, w: 1376, h: 768 } };
  const ATL = { layout: "pair", pair: [field], maxPx: 600, labels: [{ name: "", sub: "3I/ATLAS = the row of coloured dots · Gemini North, July 2025" }] };
  return {
    template: "story.html",
    out: "interstellar-visitors",
    images: [atlas, oum, bor],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          ...ATL, hook: true, dur: 3.4,
          kicker: "2025", title: "A comet from<br><em>another star</em>",
        },
        {
          ...ATL, dur: 4.2,
          kicker: "3I/ATLAS", title: "Only the third ever found",
          body: "Passing through once — after ʻOumuamua (2017) and 2I/Borisov (2019).",
          chip: "FACT",
        },
        {
          ...ATL, dur: 4.2,
          kicker: "The fastest of the three", title: "58 km/s",
          body: "About 210,000 km/h. ʻOumuamua had 26 km/s, Borisov 32.",
        },
        {
          layout: "single", img: oum, caption: "Artist's impression — no close-up photo exists", dur: 4.8,
          kicker: "2017 · ʻOumuamua", title: "The first — and the strangest",
          body: "It sped up with no visible gas. Leading explanation: hydrogen seeping from its ice.",
          chip: "PROBABLE_THEORY",
        },
        {
          layout: "single", img: bor, caption: "Hubble, October 2019 · colours not natural", dur: 4.4,
          kicker: "2019 · 2I/Borisov", title: "Found by one amateur",
          body: "With a telescope he built himself — the first comet known from another star.",
        },
        {
          layout: "pair", pair: [{ ...atlas, ...rock }, { ...bor, ...rock }], maxPx: 480, dur: 4.6,
          labels: [{ name: "3I/ATLAS", value: "≈ 2.6 km" }, { name: "2I/Borisov", value: "≈ 0.7 km" }],
          kicker: "Nuclei drawn to scale", title: "Small, icy cores",
          note: "ʻOumuamua: ≈ 0.4 km long. All sizes are estimates.",
        },
        {
          ...ATL, dur: 4.6,
          kicker: "How old is 3I/ATLAS?", title: "Maybe older than the Sun",
          body: "Models from its speed: 3 to 14 billion years. Our Solar System is 4.6 billion.",
          chip: "PROBABLE_THEORY",
        },
      ],
    },
    meta: {
      title: "3 visitors from other stars ☄️ 3I/ATLAS, Borisov, ʻOumuamua #shorts",
      description:
        "Only three objects from interstellar space have ever been seen passing through the Solar System. 3I/ATLAS, found on 1 July 2025, is a comet and the fastest of the three — about 58 km/s (≈ 210,000 km/h) far from the Sun, " +
        "against 26 km/s for ʻOumuamua and 32 km/s for 2I/Borisov. ʻOumuamua (2017), the first, sped up as it left with no visible gas — the leading explanation is hydrogen seeping from its ice. " +
        "2I/Borisov (2019), the first comet known from another star, was found by amateur astronomer Gennadiy Borisov with a telescope he built himself. " +
        "Their solid cores are small — about 2.6 km for 3I/ATLAS, roughly 0.7 km for Borisov and 0.4 km for ʻOumuamua (all estimates). " +
        "Age models from 3I/ATLAS's speed give 3 to 14 billion years, so it is probably, but not certainly, older than our 4.6-billion-year-old Solar System.",
      tags: "#space #3IATLAS #interstellar #comet #oumuamua #astronomy",
      short:
        "3 visitors from other stars ☄️ ʻOumuamua (2017) sped up with no visible gas. 2I/Borisov (2019) was found by an amateur with a home-built telescope. " +
        "3I/ATLAS (2025) is the fastest — 58 km/s — and may be older than the Sun (an estimate: 3–14 billion years).",
      shortCredits: "Gemini Observatory/NOIRLab/NSF/AURA/K. Meech (CC BY 4.0); ESO/M. Kornmesser (artist's impression, CC BY 4.0); NASA, ESA, D. Jewitt",
      shortTags: "#space #3IATLAS #interstellar #comet #astronomy",
    },
  };
}
