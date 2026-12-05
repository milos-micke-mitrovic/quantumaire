// The Sun vs Sirius vs Betelgeuse vs UY Scuti. Stars are drawn as glowing
// discs, exactly to scale (sizeMeters). Numbers from locales/en.json
// (stops.sun / sirius / betelgeuse / uy_scuti). UY Scuti's size is an
// estimate (PROBABLE_THEORY on the site) and is labelled that way.
export default function sunVsGiantStars({ topic, common }) {
  const sunImg = { ...topic("sun") };
  const uyImg = { ...topic("uy_scuti") };
  const sun = { ...topic("sun"), glow: "#ffcf5a", glowEdge: "#ff9d2e" };
  const sirius = { ...topic("sirius"), glow: "#bcd8ff", glowEdge: "#7fb2ff" };
  const bet = { ...topic("betelgeuse"), glow: "#ff8a3d", glowEdge: "#d9381e" };
  const uy = { ...topic("uy_scuti"), glow: "#ff6a3a", glowEdge: "#b8241a" };
  return {
    template: "story.html",
    out: "sun-vs-giant-stars",
    images: [sunImg, uyImg],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: sunImg, hook: true, dur: 3.2,
          kicker: "Our Sun", title: "1.4 million km wide.<br><em>Big?</em>",
        },
        {
          layout: "pair", pair: [sun, sirius], maxPx: 460, dur: 4.4,
          labels: [{ name: "The Sun", value: "1.39 million km" }, { name: "Sirius A", value: "2.4 million km" }],
          kicker: "Drawn to scale", title: "Sirius: 1.7× wider",
          body: "The brightest star in our night sky — about 25 times the Sun's light.", chip: "FACT",
        },
        {
          layout: "pair", pair: [bet, sun], maxPx: 620, dur: 5.0,
          labels: [{ name: "Betelgeuse", value: "≈ 1 billion km" }, { name: "The Sun", sub: "to scale: a dot" }],
          kicker: "Drawn to scale", title: "Betelgeuse: about 700× wider",
          body: "Put it where the Sun is and it would swallow the orbits of Mercury, Venus, Earth and Mars.",
          chip: "FACT",
        },
        {
          layout: "pair", pair: [uy, bet], maxPx: 500, dur: 4.8,
          labels: [{ name: "UY Scuti", value: "≈ 1.3 billion km" }, { name: "Betelgeuse", value: "≈ 1 billion km" }],
          kicker: "Drawn to scale", title: "UY Scuti: probably bigger still",
          body: "About 909 times the Sun's radius — a 2023 estimate.", chip: "PROBABLE_THEORY",
        },
        {
          layout: "pair", pair: [uy, bet], maxPx: 500, dur: 4.4,
          labels: [{ name: "UY Scuti", value: "≈ 70 light-minutes" }, { name: "Betelgeuse", value: "≈ 1 billion km" }],
          kicker: "How wide is that?", title: "Light needs 70 minutes to cross it",
          body: "Longer than sunlight takes to reach Jupiter.",
        },
        {
          layout: "single", img: uyImg, caption: "Illustration", dur: 4.4,
          kicker: "The twist", title: "Only about 7–10 Suns heavy",
          body: "Most of UY Scuti is near-vacuum — a giant balloon held up by pressure.",
        },
      ],
    },
    meta: {
      title: "Our Sun vs the biggest stars ☀️ #shorts",
      description:
        "The Sun is 1.39 million km wide. Sirius A, the brightest star in our night sky, is 1.7 times wider. " +
        "Betelgeuse is about 700 times wider — put it where the Sun is and it would swallow the orbits of Mercury, Venus, Earth and Mars. " +
        "UY Scuti is probably bigger still: about 909 times the Sun's radius (a 2023 estimate), so wide that light needs about 70 minutes to cross it — yet it weighs only about 7–10 Suns. " +
        "Stars drawn to scale.",
      tags: "#space #stars #sun #betelgeuse #astronomy #science",
      short:
        "Our Sun vs the biggest stars ☀️ Drawn to scale: Sirius A is 1.7× wider than the Sun, Betelgeuse about 700× — it would swallow Mars's orbit. " +
        "UY Scuti is probably bigger still (≈909× the Sun's radius, a 2023 estimate), yet weighs only 7–10 Suns.",
      shortCredits: "Sun: NASA/SDO; UY Scuti: illustration",
      shortTags: "#space #stars #sun #astronomy #science",
    },
  };
}
