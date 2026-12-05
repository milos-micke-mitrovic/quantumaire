// The Planck length. From locales/en.json stops.planck_length, including its
// own analogy (atom → observable universe ⇒ Planck length → ~140 m, about
// the Great Pyramid's height). "Smallest possible length" is only an
// expectation of untested theories → SPECULATIVE.
export default function planckLength({ topic, common }) {
  const pl = { ...topic("planck_length") };
  const ou = { ...topic("observable_universe"), shape: "rounded", size: 1 };
  const py = { ...topic("pyramid"), shape: "rounded", size: 1 };
  return {
    template: "story.html",
    out: "planck-length",
    images: [pl, ou, py],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: pl, caption: "Artwork: “Quantum foam”", hook: true, dur: 3.2,
          kicker: "The smallest length in physics", title: "Smaller than<br><em>anything we can measure</em>",
        },
        {
          layout: "single", img: pl, caption: "Artwork: “Quantum foam”", dur: 4.4,
          kicker: "The Planck length", title: "1.6 × 10⁻³⁵ m",
          body: "Built from three constants of nature: gravity, the speed of light and Planck's constant.",
          chip: "ESTABLISHED_THEORY",
        },
        {
          layout: "single", img: pl, caption: "Artwork: “Quantum foam”", dur: 3.8,
          kicker: "How small?", title: "10²⁰ times smaller than a proton",
          body: "That's a 1 followed by 20 zeros.",
        },
        {
          layout: "pair", pair: [ou, py], maxPx: 400, dur: 5.2,
          labels: [{ name: "An atom", value: "→ the universe" }, { name: "Planck length", value: "→ ≈ 140 m" }],
          title: "Blow an atom up to the size of the universe…",
          body: "…and the Planck length grows to about 140&nbsp;m — roughly the Great Pyramid's height.",
        },
        {
          layout: "single", img: pl, caption: "Artwork: “Quantum foam”", dur: 4.6,
          kicker: "Why it matters", title: "Where our theories break",
          body: "Here gravity and quantum effects should both matter — and no tested theory can handle that.",
        },
        {
          layout: "single", img: pl, caption: "Artwork: “Quantum foam”", dur: 4.6,
          kicker: "The smallest possible length?", title: "Maybe. Nobody knows.",
          body: "That idea comes from untested theories of quantum gravity. Nothing this small has ever been measured.",
          chip: "SPECULATIVE",
        },
        {
          layout: "single", img: pl, caption: "Artwork: “Quantum foam”", dur: 4.4,
          kicker: "Max Planck, 1899", title: "A unit even aliens could rebuild",
          body: "He defined it from nature alone — any civilisation could work it out.",
        },
      ],
    },
    meta: {
      title: "The smallest length in physics 🔬 The Planck length #shorts",
      description:
        "The Planck length is about 1.6 × 10⁻³⁵ metres — roughly 10²⁰ times smaller than a proton. If an atom were blown up to the size of the observable universe, the Planck length would be about 140 metres, roughly the height of the Great Pyramid. " +
        "It's built from three constants of nature, and it's where gravity and quantum effects should both matter. It is often called the smallest possible length, but that is an expectation from untested theories — nothing this small has ever been measured. Max Planck defined it in 1899.",
      tags: "#physics #quantum #science #planck #universe",
      short:
        "The smallest length in physics 🔬 The Planck length: 1.6 × 10⁻³⁵ m, 10²⁰ times smaller than a proton. Blow an atom up to the size of the universe and it's still only ~140 m — a Great Pyramid. " +
        "The smallest possible length? Maybe — nobody has measured anything that small.",
      shortCredits: "Alex Sukontsev (CC BY-SA 2.0); Pablo Carlos Budassi (CC BY-SA 4.0); Nina-no (CC BY-SA 2.5)",
      shortTags: "#physics #quantum #science #planck #universe",
    },
  };
}
