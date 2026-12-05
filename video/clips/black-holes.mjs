// Sagittarius A* vs M87* (+ TON 618). Numbers from locales/en.json:
// stops.supermassive_black_hole, stops.m87_black_hole, stops.ton_618.
// The two horizons differ ~1,600× (38e12 / 24e9 m), so the pair is shown in
// equal boxes and says so — at true scale Sgr A* would be invisible.
export default function blackHoles({ topic, common }) {
  const sgr = { ...topic("supermassive_black_hole"), shape: "rounded" };
  const m87 = { ...topic("m87_black_hole"), shape: "rounded" };
  const ton = { ...topic("ton_618"), shape: "rounded" };
  return {
    template: "story.html",
    out: "black-holes",
    images: [sgr, m87, ton],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: sgr, hook: true, dur: 3.4,
          kicker: "Our galaxy's black hole", title: "4 million Suns.<br><em>And it's small.</em>",
        },
        {
          layout: "single", img: sgr, dur: 4.6,
          kicker: "Sagittarius A*", title: "24 million km across",
          body: "17 Suns side by side would fit across it — yet it would sit inside Mercury's orbit.",
          chip: "FACT",
        },
        {
          layout: "single", img: m87, dur: 4.4,
          kicker: "M87* · 55 million light-years away", title: "6.5 billion Suns",
          body: "The first black hole ever photographed — released on 10 April 2019.",
          chip: "FACT",
        },
        {
          layout: "pair", pair: [{ ...sgr, size: 1 }, { ...m87, size: 1 }], maxPx: 400, dur: 4.8,
          labels: [{ name: "Sagittarius A*", value: "24 million km" }, { name: "M87*", value: "38 billion km" }],
          kicker: "Side by side", title: "About 1,600× wider",
          note: "Not to scale — drawn truly, Sagittarius A* would be too small to see.",
        },
        {
          layout: "single", img: m87, dur: 4.4,
          kicker: "How big is that?", title: "Wider than the orbits of all 8 planets",
          body: "More than 250 times the distance from Earth to the Sun.",
        },
        {
          layout: "single", img: ton, caption: "NASA visualisation — not a photo", dur: 5.0,
          kicker: "And then there's TON 618", title: "≈ 40 billion Suns",
          body: "An estimate — about ten thousand times Sagittarius A*. Its light left before our Sun existed.",
          chip: "PROBABLE_THEORY",
        },
      ],
    },
    meta: {
      title: "Our galaxy's black hole is tiny next to this one 🕳️ #shorts",
      description:
        "Sagittarius A*, the black hole at the centre of the Milky Way, weighs about 4.15 million Suns and is about 24 million km across — it would fit inside Mercury's orbit. " +
        "M87*, the first black hole ever photographed (2019), weighs about 6.5 billion Suns and is roughly 38 billion km across — wider than the orbits of all eight planets. " +
        "TON 618 is estimated at around 40 billion Suns; its light left before our Sun existed.",
      tags: "#space #blackhole #astronomy #science #universe #m87",
      short:
        "Our galaxy's black hole is tiny next to this one 🕳️ Sagittarius A*: 4 million Suns, 24 million km across. " +
        "M87*: 6.5 billion Suns, 38 billion km — about 1,600× wider. TON 618: an estimated 40 billion Suns.",
      shortCredits: "EHT Collaboration (CC BY 4.0); NASA/Goddard SVS",
      shortTags: "#space #blackhole #astronomy #science #universe",
    },
  };
}
