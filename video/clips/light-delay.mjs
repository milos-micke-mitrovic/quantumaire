// Distances as light travel time. Numbers from locales/en.json:
// sun (8 min 20 s), saturn ifDistance (sunlight needs 80 minutes — said as
// sunlight, as on the site), voyager1 (one light-day), proxima_centauri
// (4.24 ly), andromeda (2.5 million ly; "when Homo was in its infancy").
// Moon: 384,400 km (stops.moon fact2) / 299,792 km/s = 1.28 s → "1.3 seconds".
export default function lightDelay({ topic, common }) {
  const moon = topic("moon"), sun = topic("sun"), sat = topic("saturn"), v = topic("voyager1");
  const prox = topic("proxima_centauri"), andr = topic("andromeda");
  return {
    template: "story.html",
    out: "light-delay",
    images: [moon, sun, sat, v, prox, andr],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        { layout: "single", img: moon, hook: true, dur: 3.2, kicker: "Look up tonight", title: "Everything you see<br>is <em>the past</em>" },
        {
          layout: "single", img: moon, dur: 3.8, kicker: "The Moon · 384,400 km", title: "1.3 seconds ago",
          body: "That's how long its light takes to reach you.",
        },
        {
          layout: "single", img: sun, dur: 3.8, kicker: "The Sun · 150 million km", title: "8 minutes 20 seconds ago",
          body: "If it vanished, you wouldn't know for 8 minutes.",
        },
        {
          layout: "single", img: sat, dur: 3.8, kicker: "Saturn", title: "About 80 light-minutes out",
          body: "Sunlight needs longer to get there than most movies run.",
        },
        {
          layout: "single", img: v, caption: "A Voyager spacecraft", dur: 3.9, kicker: "Voyager 1 · farthest human-made object",
          title: "1 light-day", body: "Its radio signals now take a full day to reach us.",
        },
        {
          layout: "single", img: prox, dur: 4.0, kicker: "Proxima Centauri · nearest star", title: "4.24 years ago",
          body: "The light you see left it more than four years ago.",
        },
        {
          layout: "single", img: andr, dur: 5.2, kicker: "Andromeda galaxy · naked-eye visible", title: "2.5 million years ago",
          body: "Its light set out when our genus, Homo, was still in its infancy in Africa.", chip: "FACT",
        },
      ],
    },
    meta: {
      title: "Everything you see in the sky is the past ✨ How old is the light? #shorts",
      description:
        "Light is fast, but not instant — so everything in the sky is a picture of the past. Moonlight is about 1.3 seconds old. " +
        "Sunlight takes 8 minutes 20 seconds to reach us, and about 80 minutes to reach Saturn. Voyager 1, the farthest human-made object, " +
        "is now one light-day away: its signals take a full day. Proxima Centauri, the nearest star, is 4.24 light-years away. " +
        "And the Andromeda galaxy — visible to the naked eye on a dark night — sent the light you see 2.5 million years ago, when our genus, Homo, was in its infancy.",
      tags: "#space #speedoflight #andromeda #voyager1 #astronomy #science",
      short:
        "Everything you see in the sky is the past ✨ Moonlight: 1.3 s old. Sunlight: 8 min 20 s. Voyager 1: 1 light-day. " +
        "Proxima Centauri, the nearest star: 4.24 years. Andromeda: 2.5 million years — its light left when our genus was in its infancy.",
      shortCredits: "Gregory H. Revera (CC BY-SA 3.0), NASA/SDO, NASA/JPL/SSI/Cassini, NASA/JPL, ESA/Hubble/NASA, Adam Evans (CC BY 2.0)",
      shortTags: "#space #speedoflight #andromeda #astronomy #science",
    },
  };
}
