// "95% of the universe is missing." Shares from locales/en.json: dark
// matter ≈ 27% (stops.dark_matter.facts.fact1), dark energy ≈ 68%
// (stops.dark_energy.facts.fact1); ordinary matter ≈ 5% is the remainder
// (100 − 27 − 68). Both are PROBABLE_THEORY on the site, so chips say so.
export default function darkUniverse({ topic, common }) {
  const dm = { ...topic("dark_matter") };
  const de = { ...topic("dark_energy") };
  const DM = "The Bullet Cluster — two colliding galaxy clusters";
  const DE = "Hubble Ultra Deep Field — thousands of galaxies";
  return {
    template: "story.html",
    out: "dark-universe",
    images: [de, dm],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: de, caption: DE, hook: true, dur: 3.4,
          kicker: "Stars, planets, you", title: "Only about <em>5%</em><br>of the universe",
        },
        {
          layout: "single", img: de, caption: DE, dur: 4.4,
          kicker: "The universe's recipe", title: "5% · 27% · 68%",
          body: "Ordinary matter · dark matter · dark energy — shares of all its mass and energy.",
        },
        {
          layout: "single", img: dm, caption: DM, dur: 4.6,
          kicker: "Dark matter · about 27%", title: "Galaxies spin too fast",
          body: "The matter we can see can't hold them together. Something invisible adds the extra gravity.",
          chip: "PROBABLE_THEORY",
        },
        {
          layout: "single", img: dm, caption: DM, dur: 4.6,
          kicker: "We can map its gravity", title: "5× more than normal matter",
          body: "Gravitational lensing shows where it is — yet no dark-matter particle has ever been detected.",
        },
        {
          layout: "single", img: de, caption: DE, dur: 4.4,
          kicker: "Dark energy · about 68%", title: "The universe is speeding up",
          body: "Found in 1998: cosmic expansion isn't slowing down — it's accelerating.",
          chip: "PROBABLE_THEORY",
        },
        {
          layout: "single", img: de, caption: DE, dur: 4.4,
          kicker: "In every cubic metre", title: "Even the space around you",
          body: "Something in empty space pushes outward. Recent survey data hint it may be weakening.",
        },
        {
          layout: "single", img: de, caption: DE, dur: 3.4,
          kicker: "The honest answer", title: "We don't know<br>what either one is.",
        },
      ],
    },
    meta: {
      title: "95% of the universe is missing 🌌 Dark matter & dark energy #shorts",
      description:
        "Everything made of atoms — stars, planets, gas, you — is only about 5% of the universe's mass and energy. About 27% is dark matter: galaxies spin too fast for the matter we can see to hold them together, " +
        "and gravitational lensing lets us map the invisible mass that does — about five times more than all ordinary matter. Yet no dark-matter particle has ever been detected. " +
        "About 68% is dark energy: since 1998 we know the expansion of the universe is accelerating, as if something in every cubic metre of empty space pushes outward. DESI survey data (2024–25) hint it may be weakening over time. " +
        "We don't yet know what either one is.",
      tags: "#space #darkmatter #darkenergy #universe #cosmology #science",
      short:
        "95% of the universe is missing 🌌 Stars, planets and you are only about 5%. ~27% is dark matter — invisible mass that keeps galaxies from flying apart. " +
        "~68% is dark energy — whatever makes the universe's expansion speed up. Honest answer: we don't know what either one is.",
      shortCredits: "NASA/CXC/M. Markevitch; NASA/ESA/S. Beckwith (STScI)",
      shortTags: "#space #darkmatter #darkenergy #cosmology #science",
    },
  };
}
