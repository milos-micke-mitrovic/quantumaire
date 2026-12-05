// Ganymede vs Mercury — a moon wider than a planet, but less than half as heavy.
// Every number is from locales/en.json (stops.ganymede / stops.mercury facts).
export default function ganymedeVsMercury({ topic, common }) {
  // disc = the planet's disc inside its 1024×1024 photo (measured), so the
  // circles are truly to scale.
  const g = { ...topic("ganymede"), shape: "circle", disc: { d: 905, cx: 512, cy: 510, w: 1024, h: 1024 } };
  const m = { ...topic("mercury"), shape: "circle", disc: { d: 940, cx: 507, cy: 511, w: 1024, h: 1024 } };
  const moon = { ...topic("moon"), shape: "circle", disc: { d: 894, cx: 513, cy: 522, w: 1024, h: 1024 } };
  const gm = [g, m];
  return {
    template: "story.html",
    out: "ganymede-vs-mercury",
    images: [g, m, moon],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "pair", pair: gm, hook: true, dur: 3.4,
          labels: [{ name: "A moon", sub: "of Jupiter" }, { name: "A planet", sub: "closest to the Sun" }],
          title: "Moon vs planet.<br><em>Which is bigger?</em>",
        },
        {
          layout: "pair", pair: gm, dur: 4.2,
          labels: [{ name: "Ganymede", value: "5,265 km" }, { name: "Mercury", value: "4,879 km" }],
          kicker: "Drawn to scale", title: "The moon wins.",
          body: "Ganymede is about 8% wider than the planet Mercury.", chip: "FACT",
        },
        {
          layout: "pair", pair: gm, dur: 4.4,
          labels: [{ name: "Ganymede", value: "45%", sub: "of Mercury's mass" }, { name: "Mercury", value: "100%", sub: "mass" }],
          kicker: "Plot twist", title: "But Mercury is heavier.",
          body: "Ganymede has only about 45% of Mercury's mass.",
        },
        {
          layout: "pair", pair: [g, moon], dur: 4.2,
          labels: [{ name: "Ganymede", value: "5,265 km" }, { name: "Our Moon", value: "3,475 km" }],
          kicker: "Compared with our Moon", title: "1.5× wider, 2× heavier",
          body: "The largest moon in the Solar System.",
        },
        {
          layout: "single", img: g, dur: 4.6,
          kicker: "Ganymede", title: "Its own magnetic field",
          body: "The only moon that has one — and auroras that revealed a salt-water ocean buried under its ice.",
          chip: "FACT",
        },
        {
          layout: "single", img: g, dur: 4.2,
          kicker: "Next visit", title: "Juice arrives in 2031",
          body: "Launched in 2023, the probe will reach Jupiter and later orbit Ganymede.",
        },
      ],
    },
    meta: {
      title: "This moon is bigger than a planet 🪐 Ganymede vs Mercury #shorts",
      description:
        "Jupiter's moon Ganymede is about 8% wider than the planet Mercury (5,265 km vs 4,879 km) — but it has only about 45% of Mercury's mass. " +
        "It is 1.5 times wider than our Moon, the only moon with its own magnetic field, and hides a salt-water ocean under its ice. " +
        "ESA's Juice probe reaches Jupiter in 2031.",
      tags: "#space #ganymede #mercury #jupiter #astronomy #science",
    },
  };
}
