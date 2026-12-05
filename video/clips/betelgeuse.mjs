// Betelgeuse. From locales/en.json stops.betelgeuse. The orbit drawing uses
// only site numbers: Betelgeuse 1.06e12 m wide vs Earth's orbit 2 × 1.496e11 m
// (Sun's distanceFromEarthMeters) ⇒ the dashed ring is 0.282 of the disc.
// The supernova timing is "most likely within 100,000 years" — said so.
export default function betelgeuse({ topic, common }) {
  const b = { ...topic("betelgeuse") };
  const disc = { ...topic("betelgeuse"), glow: "#ff8a3d", glowEdge: "#d9381e", rings: [{ f: (2 * 1.496e11) / 1.06e12, label: "Earth's orbit" }] };
  const sun = { ...topic("sun"), glow: "#ffcf5a", glowEdge: "#ff9d2e" };
  return {
    template: "story.html",
    out: "betelgeuse",
    images: [b],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: b, caption: "Betelgeuse imaged by the ALMA telescopes", hook: true, dur: 3.2,
          kicker: "Orion's red shoulder", title: "A star that will<br><em>one day explode</em>",
        },
        {
          layout: "single", img: b, caption: "Betelgeuse imaged by the ALMA telescopes", dur: 4.2,
          kicker: "Betelgeuse · red supergiant", title: "About a billion km across",
          body: "Roughly 700 times wider than the Sun.", chip: "FACT",
        },
        {
          layout: "pair", pair: [disc, sun], maxPx: 640, dur: 5.0,
          labels: [{ name: "Betelgeuse", sub: "drawn to scale" }, { name: "The Sun", sub: "a dot at this scale" }],
          kicker: "Put it where the Sun is", title: "Earth would be deep inside",
          body: "It would swallow the orbits of Mercury, Venus, Earth and Mars.",
        },
        {
          layout: "single", img: b, caption: "Betelgeuse imaged by the ALMA telescopes", dur: 5.0,
          kicker: "The Great Dimming · 2019–2020", title: "It lost over half its light",
          body: "Not the countdown: it had thrown off gas that cooled into dust and blocked part of its light.",
          chip: "FACT",
        },
        {
          layout: "single", img: b, caption: "Betelgeuse imaged by the ALMA telescopes", dur: 4.8,
          kicker: "Someday", title: "A supernova",
          body: "Most likely within 100,000 years. It will shine about as bright as a half Moon — visible in daylight.",
        },
        {
          layout: "single", img: b, caption: "Betelgeuse imaged by the ALMA telescopes", dur: 4.0,
          kicker: "Should we worry?", title: "No.",
          body: "At roughly 550 light-years, it is far too distant to harm us.",
        },
      ],
    },
    meta: {
      title: "This star will explode — and you'll see it in daylight 💥 Betelgeuse #shorts",
      description:
        "Betelgeuse, the red star on Orion's shoulder, is a red supergiant about a billion km across — roughly 700 times wider than the Sun. " +
        "Put it where the Sun is and it would swallow the orbits of Mercury, Venus, Earth and Mars. In the Great Dimming of 2019–2020 it lost more than half its brightness — " +
        "not because it was about to explode, but because it threw off gas that cooled into dust. It will end as a supernova, most likely within 100,000 years, " +
        "shining about as bright as a half Moon and visible in daylight — but at roughly 550 light-years it is far too distant to harm us.",
      tags: "#space #betelgeuse #supernova #stars #astronomy #science",
      short:
        "This star will explode — and you'll see it in daylight 💥 Betelgeuse is ~700× wider than the Sun: in its place it would swallow Earth's orbit. " +
        "It dimmed by half in 2019–20 (dust, not the countdown). Supernova most likely within 100,000 years — bright as a half Moon, but too far to harm us.",
      shortCredits: "ALMA (ESO/NAOJ/NRAO)/E. O'Gorman/P. Kervella (CC BY 4.0)",
      shortTags: "#space #betelgeuse #supernova #astronomy #science",
    },
  };
}
