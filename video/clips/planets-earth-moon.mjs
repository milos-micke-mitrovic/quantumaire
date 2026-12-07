// "Do all the planets fit between Earth and the Moon?" — the popular claim,
// checked honestly. Planet diameters are the site's mean diameters
// (content/stops.json sizeMeters): Mercury 4,879 + Venus 12,104 + Mars 6,779
// + Jupiter 139,820 + Saturn 116,460 + Uranus 50,724 + Neptune 49,244
// = 380,010 km.
// The gap is surface to surface: centre distance − Earth radius (6,371) −
// Moon radius (1,737.4).
//   average 384,400 km (site, stops.moon fact2) → gap 376,292 → 3,718 km short
//   perigee ≈ 363,300 km (mean perigee)          → gap 355,192 → 24,818 km short
//   apogee  ≈ 405,500 km (mean apogee)           → gap 397,392 → 17,382 km spare
// Perigee/apogee are the standard mean values (not on the site); the swing
// 405,500 − 363,300 ≈ 42,000 km.
// Planet photos: `disc` = circle fitted to each photo (RANSAC on the limb).
const KM = 1000;
export default function planetsEarthMoon({ topic, common }) {
  const P = (id, d, cx, cy, extra = {}) => ({ ...topic(id), disc: { d, cx, cy, w: 1024, h: 1024 }, ...extra });
  const earth = P("earth", 915, 511, 510);
  const moon = P("moon", 893, 513, 519, { labelBelow: true });
  const items = [
    P("mercury", 942, 506, 511),
    P("venus", 871, 522, 512),
    P("mars", 869, 508, 510),
    P("jupiter", 961, 515, 533),
    // Saturn: globe ≈ 500 px wide in the photo; drawn unclipped so the
    // rings stick out sideways (they don't add to the line-up's length).
    P("saturn", 500, 511, 511, { raw: true, rawImg: "assets/saturn-alpha.png", labelOff: 300 }),
    P("uranus", 893, 512, 515),
    P("neptune", 884, 516, 515),
  ];
  const gap = { avg: (384400 - 6371 - 1737.4) * KM, near: (363300 - 6371 - 1737.4) * KM, far: (405500 - 6371 - 1737.4) * KM };
  const base = { top: earth, bottom: moon, items, scale: 920 / (gap.far / KM), y0: 110 };
  const st = (o) => ({ ...base, ...o });
  return {
    template: "story.html",
    out: "planets-earth-moon",
    images: [earth, moon, ...items],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "stack", stack: st({ gapM: gap.avg }), hook: true, dur: 3.4,
          kicker: "A famous claim", title: "All the planets fit between <em>Earth and the Moon?</em>",
        },
        {
          layout: "stack", stack: st({ gapM: gap.avg, showItems: true, drop: true }), dur: 4.6,
          kicker: "Drawn to scale", title: "Let's line them up",
          body: "Mercury to Neptune: 380,010 km of planet.",
        },
        {
          layout: "stack", stack: st({ gapM: gap.avg, showItems: true, mark: "over", markText: "3,700 km<br>too long" }), dur: 4.8,
          kicker: "Moon at its average distance", title: "They don't fit!",
          body: "384,400 km is centre to centre. Surface to surface, the gap is 376,300 km.",
        },
        {
          layout: "stack", stack: st({ gapM: gap.near, showItems: true, mark: "over", markText: "25,000 km<br>too long" }), dur: 4.0,
          kicker: "Moon at its closest · ≈363,300 km", title: "Even worse",
        },
        {
          layout: "stack", stack: st({ gapM: gap.far, showItems: true, mark: "fit", markText: "17,000 km<br>to spare" }), dur: 4.4,
          kicker: "Moon at its farthest · ≈405,500 km", title: "Now they fit!", chip: "FACT",
        },
        {
          layout: "stack", stack: st({ gapM: gap.far, showItems: true }), dur: 4.4,
          kicker: "The honest answer", title: "Only sometimes.",
          body: "The Moon's orbit is an oval — the gap changes by about 42,000 km every month.",
        },
      ],
    },
    meta: {
      title: "Do all the planets fit between Earth and the Moon? 🌍🌕 #shorts",
      description:
        "A famous claim says all the planets fit between Earth and the Moon. Lined up, Mercury to Neptune add up to 380,010 km. " +
        "But the 384,400 km average distance is measured centre to centre — surface to surface the gap is about 376,300 km, so on average they don't fit: about 3,700 km too long. " +
        "With the Moon at its closest (≈363,300 km) they're about 25,000 km too long. With the Moon at its farthest (≈405,500 km) they fit, with about 17,000 km to spare. " +
        "Honest answer: only sometimes. Planets drawn to scale (mean diameters).",
      tags: "#space #planets #moon #solarsystem #astronomy #science",
      short:
        "Do all the planets fit between Earth and the Moon? 🌍🌕 Lined up they make 380,010 km. The average gap, surface to surface, is only 376,300 km — 3,700 km too short! " +
        "Only when the Moon is near its farthest (≈405,500 km) do they fit. Honest answer: sometimes.",
      shortCredits: "NASA, ESA, Gregory H. Revera (CC BY-SA 3.0)",
      shortTags: "#space #planets #moon #solarsystem #science",
    },
  };
}
