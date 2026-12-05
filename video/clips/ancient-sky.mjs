// How ancient people built the sky into stone. Only claims the site makes
// (locales/en.json): the Great Pyramid's near-perfect cardinal alignment and
// mainstream date (the topic is badged ESTABLISHED_THEORY), Stonehenge's
// solstice axis, the Nebra disc, El Castillo's 365 steps and equinox serpent
// (real, but whether it was planned is debated), the Dendera zodiac's date.
// No Orion-correlation claim: the site doesn't make one.
export default function ancientSky({ topic, common }) {
  const [pyr, sto, neb, cas, den] = ["pyramid", "stonehenge", "nebra_sky_disc", "el_castillo", "dendera_zodiac"].map(topic);
  return {
    template: "story.html",
    out: "ancient-sky",
    images: [pyr, sto, neb, cas, den],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        {
          layout: "single", img: pyr, hook: true, dur: 3.4,
          kicker: "Ancient skywatchers", title: "They built the sky<br><em>into stone</em>",
        },
        {
          layout: "single", img: pyr, dur: 4.4,
          kicker: "The Great Pyramid · c. 2560 BCE", title: "Lined up with the compass",
          body: "Its sides face north, south, east and west almost perfectly.",
          chip: "ESTABLISHED_THEORY",
        },
        {
          layout: "single", img: sto, dur: 4.2,
          kicker: "Stonehenge · c. 2500 BC", title: "Aimed at midsummer",
          body: "Its main axis points to the midsummer sunrise and the midwinter sunset.",
          chip: "FACT",
        },
        {
          layout: "single", img: neb, dur: 4.4,
          kicker: "Nebra Sky Disc · buried c. 1600 BC", title: "The oldest picture of the sky",
          body: "A gold Sun or Moon, a crescent and 32 stars — seven of them probably the Pleiades.",
          chip: "FACT",
        },
        {
          layout: "single", img: cas, dur: 4.6,
          kicker: "El Castillo, Chichén Itzá", title: "365 steps",
          body: "One for each day of the Maya year. Around the equinoxes, a serpent of light crawls down the stairs.",
          note: "Planned on purpose? Still debated.",
        },
        {
          layout: "single", img: den, dur: 4.4,
          kicker: "Dendera Zodiac · c. 50 BC", title: "A map of that summer's sky",
          body: "The five planets sit where they really were in 50 BC.",
          chip: "FACT",
        },
      ],
    },
    meta: {
      title: "How ancient people built the sky into stone 🌅 #shorts",
      description:
        "The Great Pyramid's sides face the four compass points almost perfectly. Stonehenge is aimed at the midsummer sunrise. " +
        "The Nebra Sky Disc is the oldest known concrete picture of the sky. El Castillo has 365 steps and a serpent of light at the equinoxes (whether it was planned is debated). " +
        "And the Dendera Zodiac shows the planets where they were in the summer of 50 BC.",
      tags: "#history #archaeology #astronomy #pyramids #stonehenge #science",
    },
  };
}
