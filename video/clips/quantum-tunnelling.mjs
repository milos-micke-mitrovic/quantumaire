// Quantum tunnelling — the idea clip. Everything from locales/en.json
// stops.quantum_tunnelling (body, narrative, facts 3/5/6/7). The image is
// the first scanning tunnelling microscope (IBM Zurich, 1981).
export default function quantumTunnelling({ topic, common }) {
  const q = { ...topic("quantum_tunnelling") };
  const CAP = "The first scanning tunnelling microscope (IBM, 1981)";
  const one = (b) => ({ layout: "single", img: q, caption: CAP, ...b });
  return {
    template: "story.html",
    out: "quantum-tunnelling",
    images: [q],
    data: {
      ...common,
      outro: 3.2,
      beats: [
        one({ hook: true, dur: 3.4, kicker: "Quantum tunnelling", title: "Crossing a wall<br><em>you can't climb</em>" }),
        one({
          dur: 4.4, kicker: "Roll a ball gently at a hill", title: "It rolls back.",
          body: "But a quantum particle is a wave — and the wave doesn't stop dead at the barrier.",
        }),
        one({
          dur: 4.6, kicker: "If the barrier is thin enough", title: "It can turn up on the other side",
          body: "A little of the wave leaks through — a small chance the particle simply appears there.", chip: "FACT",
        }),
        one({
          dur: 5.4, kicker: "Why the Sun shines", title: "Protons tunnel to fuse",
          body: "Without it, fusion would need about 10 billion K — hundreds of times hotter than the Sun's core.",
        }),
        one({
          dur: 4.4, kicker: "In your pocket", title: "Flash memory",
          body: "Phones, SSDs and USB sticks store bits by pushing electrons through a thin insulating layer.",
        }),
        one({
          dur: 4.2, kicker: "Seeing single atoms", title: "This microscope",
          body: "It feels out atoms by the tunnelling current — Nobel Prize 1986.",
        }),
        one({
          dur: 5.0, kicker: "So can you walk through a wall?", title: "No.",
          body: "The chance falls off steeply with every extra particle and every nanometre.",
          note: "Yet a centimetre-sized circuit did tunnel — Nobel Prize 2025.",
        }),
      ],
    },
    meta: {
      title: "Particles can cross walls they can't climb ⚛️ Quantum tunnelling #shorts",
      description:
        "Roll a ball too gently at a hill and it rolls back. A quantum particle is described by a wave, and its wave doesn't stop dead at a barrier — " +
        "if the barrier is thin enough, a little of it reaches the far side, so the particle has a small chance of simply turning up there. " +
        "The Sun shines because of it: without tunnelling, protons would only fuse at about 10 billion K, hundreds of times hotter than the Sun's core. " +
        "Flash memory in phones, SSDs and USB sticks writes bits by tunnelling electrons through a thin insulating layer, and the scanning tunnelling microscope (IBM, 1981; Nobel Prize 1986) maps single atoms. " +
        "You can't walk through a wall — the odds fall off steeply — yet a centimetre-sized superconducting circuit did tunnel, earning the 2025 Nobel Prize in Physics.",
      tags: "#physics #quantum #quantumphysics #science #sun",
      short:
        "Particles can cross walls they can't climb ⚛️ A quantum particle is a wave, and a little of it leaks through thin barriers. " +
        "The Sun shines thanks to it, flash memory in your phone uses it, and a tunnelling microscope sees single atoms. You? No — the odds vanish with size.",
      shortCredits: "J Brew (CC BY-SA 2.0, cropped)",
      shortTags: "#physics #quantum #science #sun",
    },
  };
}
