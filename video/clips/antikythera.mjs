// The Antikythera mechanism. Claims from locales/en.json
// (stops.antikythera_mechanism). Left out on purpose: the planet display —
// inscriptions mention it, but its gearing is a modern reconstruction.
export default function antikythera({ topic, common }) {
  const a = { ...topic("antikythera_mechanism") };
  const CAP = "Fragment A — the largest surviving piece";
  return {
    template: "story.html",
    out: "antikythera",
    images: [a],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: a, caption: CAP, hook: true, dur: 3.4,
          kicker: "Ancient Greece", title: "A 2,000-year-old<br><em>sky calculator</em>",
        },
        {
          layout: "single", img: a, caption: CAP, dur: 4.4,
          kicker: "Antikythera · 1900–1901", title: "Found in a shipwreck",
          body: "Sponge divers brought up a corroded lump of bronze and wood from 45 m down.",
          chip: "FACT",
        },
        {
          layout: "single", img: a, caption: CAP, dur: 4.2,
          kicker: "1902", title: "Then someone saw a gear",
          body: "For a year nobody noticed. Today 82 fragments survive, with 30 bronze gears.",
        },
        {
          layout: "single", img: a, caption: CAP, dur: 4.4,
          kicker: "Turn the hand crank…", title: "It showed the sky",
          body: "Where the Sun and Moon are, the Moon's phase — even the Moon's changing speed.",
        },
        {
          layout: "single", img: a, caption: CAP, dur: 4.4,
          kicker: "On the back dials", title: "It predicted eclipses",
          body: "With the 18-year saros cycle — and it counted the 4-year cycle of the Olympic Games.",
        },
        {
          layout: "single", img: a, caption: CAP, dur: 4.6,
          kicker: "Shoebox-sized · c. 150–100 BC", title: "Nothing like it for 1,000+ years",
          body: "Machines this complex appear again only with medieval astronomical clocks.",
        },
      ],
    },
    meta: {
      title: "A 2,000-year-old computer found in a shipwreck ⚙️ Antikythera #shorts",
      description:
        "In 1900–1901 sponge divers and the Greek navy raised statues, pottery — and a corroded lump of bronze and wood — from an ancient shipwreck 45 m down off the Greek island of Antikythera. " +
        "In 1902 someone spotted a gear wheel in it. Today it survives as 82 fragments with 30 bronze gears. Turned by a hand crank, the mechanism showed the positions of the Sun and Moon, the Moon's phase and even its changing speed; " +
        "back dials predicted eclipses with the 18-year saros cycle and counted the four-year cycle of the Olympic Games. It was made probably around 150–100 BC and sat in a case about 33 cm long — " +
        "nothing of similar mechanical complexity is known again for more than a thousand years.",
      tags: "#history #archaeology #antikythera #ancientgreece #astronomy #science",
      short:
        "A 2,000-year-old computer found in a shipwreck ⚙️ The Antikythera mechanism (c. 150–100 BC) used bronze gears to show the Sun, the Moon and its phases — and to predict eclipses. " +
        "Found by sponge divers in 1900–1901; 82 fragments survive. Nothing this complex appears again for over 1,000 years.",
      shortCredits: "Logg Tandy (CC BY 4.0)",
      shortTags: "#history #archaeology #antikythera #ancientgreece #astronomy",
    },
  };
}
