// Voyager 1 — the farthest human-made object, one light-day from Earth
// since 18 November 2026. Every number is from locales/en.json
// stops.voyager1 (body, narrative, ifDistance, facts).
export default function voyager1({ topic, common }) {
  const v = { ...topic("voyager1") };
  const CAP = "A Voyager spacecraft";
  const one = (b) => ({ layout: "single", img: v, caption: CAP, ...b });
  return {
    template: "story.html",
    out: "voyager1",
    images: [v],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        one({ hook: true, dur: 3.3, kicker: "November 2026", title: "Something we built<br>is now <em>one light-day away</em>" }),
        one({
          dur: 4.2, kicker: "Voyager 1 · launched 1977", title: "Still working, 49 years later",
          body: "Now in interstellar space, with the last two of its instruments still switched on.",
        }),
        one({
          dur: 4.6, kicker: "26 billion km from Earth", title: "A radio message takes a full day",
          body: "More than 173 times Earth's distance from the Sun.", chip: "FACT",
        }),
        one({ dur: 3.8, kicker: "Its speed", title: "61,000 km/h", body: "About 17 km per second, relative to the Sun." }),
        one({
          dur: 4.4, kicker: "And yet", title: "17,600 years per light-year",
          body: "The nearest star is more than four light-years away.",
        }),
        one({
          dur: 5.4, kicker: "Shrink the trip to a football pitch", title: "The nearest star: 160 km away",
          body: "If Earth-to-Voyager were 105 m, the Sun would be 60 cm from Earth.",
        }),
        one({
          dur: 4.2, kicker: "On board", title: "A message for anyone",
          body: "The Golden Record: sounds and images of Earth, for any future finder.",
        }),
      ],
    },
    meta: {
      title: "The farthest thing humans ever built is now one light-day away 🛰️ Voyager 1 #shorts",
      description:
        "Voyager 1 launched in September 1977 to fly past Jupiter and Saturn. Nearly half a century later it is still working — in interstellar space, " +
        "about 26 billion km from Earth (more than 173 astronomical units). On 18 November 2026 it became the first human-made object one light-day from Earth: " +
        "every radio signal now takes a full day to arrive. It travels at about 61,000 km/h, yet it would need about 17,600 years to cover a single light-year — " +
        "and the nearest star is more than four light-years away. Shrink Earth-to-Voyager to a 105 m football pitch and the nearest star is still more than 160 km away.",
      tags: "#space #voyager1 #nasa #interstellar #astronomy #science",
      short:
        "The farthest thing humans ever built is now one light-day away 🛰️ Voyager 1 (launched 1977) is ~26 billion km out — a radio message takes a full day. " +
        "At 61,000 km/h it still needs ~17,600 years per light-year. Shrink the trip to a football pitch and the nearest star is 160 km away.",
      shortCredits: "NASA/JPL",
      shortTags: "#space #voyager1 #nasa #astronomy #science",
    },
  };
}
