// Milky Way vs Andromeda. From locales/en.json (stops.milky_way / andromeda).
// Andromeda's width isn't in the text; "≈ 200,000 ly / about twice as wide"
// is arithmetic from sizeMeters (2e21 vs 1e21 m). Photos aren't framed to
// scale (the Milky Way one is a sky view), so boxes are equal and say so.
// The merger is only a ~50:50 chance (2025 study) — said exactly that way.
export default function milkyWayVsAndromeda({ topic, common }) {
  const mw = { ...topic("milky_way"), shape: "rounded", size: 1 };
  const an = { ...topic("andromeda"), shape: "rounded", size: 1 };
  const anImg = { ...topic("andromeda") };
  const pair = [mw, an];
  return {
    template: "story.html",
    out: "milky-way-vs-andromeda",
    images: [mw, an],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "pair", pair, maxPx: 420, hook: true, dur: 3.4,
          labels: [{ name: "Milky Way", sub: "our home" }, { name: "Andromeda", sub: "our neighbour" }],
          title: "Our galaxy vs<br><em>the one next door</em>",
        },
        {
          layout: "pair", pair, maxPx: 420, dur: 4.6,
          labels: [{ name: "Milky Way", value: "100,000 ly" }, { name: "Andromeda", value: "≈ 200,000 ly" }],
          kicker: "Width", title: "Andromeda is about twice as wide",
          note: "Light-years across. Pictures not to scale.",
        },
        {
          layout: "pair", pair, maxPx: 420, dur: 4.8,
          labels: [{ name: "Milky Way", value: "100–400 billion" }, { name: "Andromeda", value: "≈ 1 trillion" }],
          title: "And it has more stars",
          body: "Yet they weigh about the same — roughly a trillion Suns each, mostly dark matter.",
        },
        {
          layout: "single", img: anImg, dur: 4.4,
          kicker: "Look up on a dark night", title: "You can see it with your own eyes",
          body: "A faint smudge — about six full Moons wide in our sky.", chip: "FACT",
        },
        {
          layout: "single", img: anImg, dur: 4.4,
          kicker: "2.5 million light-years away", title: "Its light is ancient",
          body: "It set out when our genus, Homo, was still in its infancy.",
        },
        {
          layout: "single", img: anImg, dur: 5.2,
          kicker: "Closing in at 110 km/s", title: "A future collision?",
          body: "They may merge into one galaxy, nicknamed Milkomeda — a 2025 study puts the odds within 10 billion years at about 50:50.",
        },
      ],
    },
    meta: {
      title: "Milky Way vs Andromeda 🌌 Which galaxy is bigger? #shorts",
      description:
        "The Milky Way is about 100,000 light-years across and holds 100–400 billion stars. Andromeda, 2.5 million light-years away, is roughly twice as wide and has about a trillion stars — " +
        "yet the two weigh about the same, mostly dark matter. You can see Andromeda with the naked eye on a dark night. " +
        "The galaxies are closing in at about 110 km/s and may one day merge into \"Milkomeda\" — a 2025 study puts the odds within 10 billion years at about 50:50.",
      tags: "#space #galaxy #andromeda #milkyway #astronomy #science",
      short:
        "Milky Way vs Andromeda 🌌 Andromeda is about twice as wide and has ~1 trillion stars (we have 100–400 billion), yet they weigh about the same. " +
        "It's visible to the naked eye, 2.5 million light-years away, closing at 110 km/s — a merger is a 50:50 chance within 10 billion years.",
      shortCredits: "ESO/Y. Beletsky; Adam Evans (CC BY 2.0)",
      shortTags: "#space #galaxy #andromeda #astronomy #science",
    },
  };
}
