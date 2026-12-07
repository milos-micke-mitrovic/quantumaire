// Saturn. Numbers from locales/en.json stops.saturn (facts, narrative,
// funFact). "Would float" is said as the site says it — a thought
// experiment (density 0.69 g/cm³, "a big enough bathtub").
// Disc crops measured from the 1024² images: Earth disc 912 px at
// (510,514); Saturn's globe (equatorial) ≈ 536 px at (504,517).
export default function saturn({ topic, common }) {
  const s = { ...topic("saturn") };
  const sd = { ...topic("saturn"), shape: "circle", disc: { d: 536, cx: 504, cy: 517, w: 1024, h: 1024 } };
  const e = { ...topic("earth"), shape: "circle", disc: { d: 912, cx: 510, cy: 514, w: 1024, h: 1024 } };
  const CAP = "Saturn seen by Cassini";
  return {
    template: "story.html",
    out: "saturn",
    images: [s, e],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        { layout: "single", img: s, caption: CAP, hook: true, dur: 3.2, kicker: "Saturn", title: "A planet that<br><em>would float</em>" },
        {
          layout: "pair", pair: [sd, e], maxPx: 620, dur: 4.4,
          labels: [{ name: "Saturn", value: "116,460 km" }, { name: "Earth", value: "12,742 km" }],
          kicker: "Drawn to scale", title: "9× wider than Earth", chip: "FACT",
        },
        {
          layout: "single", img: s, caption: CAP, dur: 5.0, kicker: "Less dense than water", title: "0.69 g/cm³",
          body: "Cubic centimetre for cubic centimetre, you are denser than Saturn.",
          note: "A thought experiment: it would float in a bathtub big enough.",
        },
        {
          layout: "single", img: s, caption: CAP, dur: 4.4, kicker: "Its rings", title: "273,500 km wide",
          body: "About three-quarters of the way from Earth to the Moon.",
        },
        {
          layout: "single", img: s, caption: CAP, dur: 4.6, kicker: "But", title: "Often only 10 metres thick",
          body: "Almost all water ice, from sand grains to icebergs. Edge-on, they almost disappear.",
        },
        {
          layout: "single", img: s, caption: CAP, dur: 4.0, kicker: "As of August 2026", title: "293 known moons",
          body: "More than any other planet.", chip: "FACT",
        },
      ],
    },
    meta: {
      title: "The planet that would float 🪐 Saturn #shorts",
      description:
        "Saturn is about 9 times wider than Earth (116,460 km), yet its average density is only 0.69 g/cm³ — less than water. " +
        "Cubic centimetre for cubic centimetre, you are denser than Saturn: in a thought-experiment bathtub big enough, it would float. " +
        "Its main rings span about 273,500 km — three-quarters of the way from Earth to the Moon — but are often only about 10 metres thick, made almost entirely of water ice. " +
        "And it has 293 known moons (as of August 2026), more than any other planet.",
      tags: "#space #saturn #planets #solarsystem #astronomy #science",
      short:
        "The planet that would float 🪐 Saturn is 9× wider than Earth but less dense than water (0.69 g/cm³) — in a big enough bathtub, it would float. " +
        "Its rings span 273,500 km, ¾ of the way to the Moon, yet are often just 10 m thick. 293 known moons.",
      shortCredits: "NASA/JPL/Space Science Institute/Cassini; Earth: NASA/Apollo 17",
      shortTags: "#space #saturn #planets #astronomy #science",
    },
  };
}
