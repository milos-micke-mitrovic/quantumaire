// Olympus Mons vs Everest. Every number from locales/en.json
// (stops.olympus_mons / stops.mount_everest). The photos are not framed to
// scale (one is seen from above, one from the side), so the pair uses equal
// boxes and the labels carry the comparison — said on screen.
export default function olympusMonsVsEverest({ topic, common }) {
  const om = { ...topic("olympus_mons"), shape: "rounded" };
  const ev = { ...topic("mount_everest"), shape: "rounded" };
  const CAP = "Olympus Mons from above — Viking orbiter mosaic";
  return {
    template: "story.html",
    out: "olympus-mons-vs-everest",
    images: [om, ev],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: om, caption: CAP, hook: true, dur: 3.4,
          kicker: "Mars", title: "This volcano makes<br><em>Everest look small</em>",
        },
        {
          layout: "pair", pair: [{ ...om, size: 1 }, { ...ev, size: 1 }], maxPx: 420, dur: 4.6,
          labels: [{ name: "Olympus Mons", value: "≈ 22 km" }, { name: "Mount Everest", value: "8,849 m" }],
          kicker: "Tallest volcano in the Solar System", title: "2.5× taller than Everest",
          note: "Photos not to scale — the numbers are.", chip: "FACT",
        },
        {
          layout: "single", img: om, caption: CAP, dur: 4.2,
          kicker: "Higher than planes fly", title: "Twice airliner height",
          body: "Airliners cruise about 11 km up. Its summit would stand twice as high.",
        },
        {
          layout: "single", img: om, caption: CAP, dur: 4.2,
          kicker: "Base about 600 km wide", title: "Nearly the size of Italy",
          body: "It covers about 300,000 km² — close to the area of Italy.",
        },
        {
          layout: "single", img: om, caption: CAP, dur: 4.4,
          kicker: "The strange part", title: "You'd hardly notice the climb",
          body: "Its slopes average only about 5% — the summit lies beyond the horizon.",
        },
        {
          layout: "single", img: om, caption: CAP, dur: 4.8,
          kicker: "Why so big?", title: "Mars never moved it",
          body: "No moving tectonic plates: lava kept piling up over one hot spot, and weaker gravity let it stand taller.",
        },
      ],
    },
    meta: {
      title: "This Mars volcano is 2.5× taller than Everest 🌋 Olympus Mons #shorts",
      description:
        "Olympus Mons on Mars is the tallest volcano known in the Solar System: its summit stands about 22 km above the surrounding plains — about 2.5 times Mount Everest's 8,849 m above sea level, and twice as high as airliners cruise. " +
        "Its base is about 600 km wide, covering about 300,000 km², close to the area of Italy. Yet its slopes average only about 5%, so someone standing on it would hardly notice being on a mountain. " +
        "It grew so big because Mars has no moving tectonic plates — lava kept piling up over the same hot spot — and Mars's weaker gravity let the pile stand taller.",
      tags: "#space #mars #olympusmons #everest #astronomy #science",
      short:
        "This Mars volcano is 2.5× taller than Everest 🌋 Olympus Mons rises about 22 km — twice as high as airliners fly — and its base covers nearly the area of Italy. " +
        "Its slopes are so gentle (≈5%) you'd hardly notice the climb. Why so big? Mars has no moving plates, so lava piled up over one hot spot.",
      shortCredits: "NASA/Viking (public domain); Everest — Nir B. Gurung (CC BY-SA 4.0)",
      shortTags: "#space #mars #olympusmons #astronomy #science",
    },
  };
}
