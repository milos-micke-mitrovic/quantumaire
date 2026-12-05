// Neutron star — city-sized, heavier than the Sun. Facts from
// locales/en.json stops.neutron_star; "70,000×" = Sun 1.39e9 m / 2e4 m.
// Gold from neutron-star mergers is "probably" on the site → PROBABLE_THEORY.
export default function neutronStar({ topic, common }) {
  const ns = { ...topic("neutron_star") };
  return {
    template: "story.html",
    out: "neutron-star",
    images: [ns],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: ns, caption: "Artist's impression of a pulsar", hook: true, dur: 3.4,
          kicker: "A dead star", title: "The size of a city.<br><em>Heavier than the Sun.</em>",
        },
        {
          layout: "single", img: ns, caption: "Artist's impression of a pulsar", dur: 4.4,
          kicker: "Neutron star", title: "About 20 km across",
          body: "The Sun is about 70,000 times wider — yet this ball holds more mass.", chip: "FACT",
        },
        {
          layout: "single", img: ns, caption: "Artist's impression of a pulsar", dur: 4.4,
          kicker: "How dense?", title: "One sugar cube of it…",
          body: "…would weigh about as much as every human on Earth combined.",
        },
        {
          layout: "single", img: ns, caption: "Artist's impression of a pulsar", dur: 4.6,
          kicker: "Born in a supernova", title: "Crushed into neutrons",
          body: "When a massive star collapses, its core is squeezed until protons and electrons merge into neutrons.",
        },
        {
          layout: "single", img: ns, caption: "Artist's impression of a pulsar", dur: 4.4,
          kicker: "Pulsars", title: "716 spins per second",
          body: "The fastest known one. Their beams sweep past Earth as regularly as an atomic clock.",
          chip: "FACT",
        },
        {
          layout: "single", img: ns, caption: "Artist's impression of a pulsar", dur: 4.6,
          kicker: "Where gold comes from", title: "Colliding neutron stars",
          body: "Much of the universe's gold was probably forged when neutron stars collided.",
          chip: "PROBABLE_THEORY",
        },
      ],
    },
    meta: {
      title: "A star the size of a city — heavier than the Sun ⭐ #shorts",
      description:
        "When a massive star collapses, its core can be crushed until protons and electrons merge into neutrons. " +
        "The result is a neutron star: about 20 km across — the Sun is about 70,000 times wider — yet more massive than the Sun. " +
        "A sugar cube of it would weigh about as much as every human on Earth. The fastest known pulsar spins 716 times a second, " +
        "and much of the universe's gold was probably forged when neutron stars collided.",
      tags: "#space #neutronstar #pulsar #astronomy #physics #science",
      short:
        "A star the size of a city — heavier than the Sun ⭐ A neutron star is about 20 km across. " +
        "A sugar cube of it would weigh as much as every human on Earth. The fastest spins 716 times a second, and colliding neutron stars probably made much of the universe's gold.",
      shortCredits: "NASA/JPL-Caltech (artist's impression)",
      shortTags: "#space #neutronstar #astronomy #physics #science",
    },
  };
}
