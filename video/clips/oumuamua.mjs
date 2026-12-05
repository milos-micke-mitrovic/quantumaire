// ʻOumuamua — the first known visitor from interstellar space.
// Claims and badges follow stops.oumuamua in locales/en.json: the object is
// FACT; the hydrogen explanation is a leading (probable) explanation; the
// alien light sail is a minority, speculative idea.
export default function oumuamua({ topic, common }) {
  const o = { ...topic("oumuamua"), shape: "rounded" };
  const eiffel = { ...topic("eiffel_tower"), shape: "rounded" };
  const ART = "Artist's impression — no close-up photo exists";
  return {
    template: "story.html",
    out: "oumuamua",
    images: [o, eiffel],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: o, caption: ART, hook: true, dur: 3.4,
          kicker: "October 2017", title: "Something arrived<br>from <em>another star</em>",
        },
        {
          layout: "single", img: o, caption: ART, dur: 4.2,
          kicker: "1I/ʻOumuamua", title: "The first interstellar visitor",
          body: "The first object known to pass through the Solar System from interstellar space.",
          chip: "FACT",
        },
        {
          layout: "single", img: o, caption: ART, dur: 4.4,
          kicker: "Spotted already leaving", title: "Closer to the Sun than Mercury",
          body: "Seen from Hawaii on 19 October 2017 — weeks after it swung past the Sun.",
        },
        {
          layout: "single", img: o, caption: ART, dur: 4.0,
          kicker: "Too fast to stay", title: "87.7 km/s",
          body: "Its speed at the closest pass. The Sun could not hold it.",
        },
        {
          // Equal boxes on purpose: the photos aren't framed to scale, so the
          // labels carry the comparison.
          layout: "pair", pair: [{ ...o, size: 1 }, { ...eiffel, size: 1 }], maxPx: 400, dur: 4.4,
          labels: [{ name: "ʻOumuamua", value: "≈ 400 m long" }, { name: "Eiffel Tower", value: "330 m tall" }],
          kicker: "How big?", title: "Longer than the Eiffel Tower is tall",
          note: "An estimate from its brightness: 100 m to a few hundred metres.",
        },
        {
          layout: "single", img: o, caption: ART, dur: 4.6,
          kicker: "The puzzle", title: "It sped up — with no visible gas",
          body: "Leading explanation: hydrogen slowly seeping out of its ice.",
          chip: "PROBABLE_THEORY",
        },
        {
          layout: "single", img: o, caption: ART, dur: 4.2,
          kicker: "Alien light sail?", title: "A minority view",
          body: "Natural explanations fit, and radio searches heard nothing.",
          chip: "SPECULATIVE",
        },
      ],
    },
    meta: {
      title: "The first visitor from another star ☄️ ʻOumuamua #shorts",
      description:
        "In October 2017 a telescope in Hawaii spotted ʻOumuamua — the first object known to come from interstellar space. " +
        "It had already swung past the Sun closer than Mercury, at 87.7 km/s, too fast for the Sun to hold. " +
        "About 400 m long (an estimate), it sped up slightly as it left, with no visible gas. The leading explanation is hydrogen seeping from its ice; the alien light-sail idea is a minority view.",
      tags: "#space #oumuamua #interstellar #astronomy #science",
    },
  };
}
