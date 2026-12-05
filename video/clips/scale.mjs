// "From the smallest thing to the whole universe" — the first short.
// Template: video/clip.html (log-scale ruler + one image per step).
const SIZES = {
  en: {
    planck_length: "1.6 × 10⁻³⁵ m", proton: "0.0000000000017 mm", atom: "0.1 nanometre",
    dna: "2 nanometres wide", virus: "100 nanometres", red_blood_cell: "7.5 micrometres",
    ant: "5 mm", human: "1.7 m", pyramid: "139 m tall", mount_everest: "8,849 m tall",
    earth: "12,742 km across", sun: "1.39 million km", solar_system: "9 billion km",
    milky_way: "100,000 light-years", observable_universe: "93 billion light-years",
  },
  sr: {
    planck_length: "1,6 × 10⁻³⁵ m", proton: "0,0000000000017 mm", atom: "0,1 nanometar",
    dna: "širine 2 nanometra", virus: "100 nanometara", red_blood_cell: "7,5 mikrometara",
    ant: "5 mm", human: "1,7 m", pyramid: "visine 139 m", mount_everest: "visine 8.849 m",
    earth: "prečnika 12.742 km", sun: "1,39 miliona km", solar_system: "9 milijardi km",
    milky_way: "100.000 svetlosnih godina", observable_universe: "93 milijarde svetlosnih godina",
  },
};
const HOOK = {
  en: "From the smallest thing<br>to the <em>whole universe</em>",
  sr: "Od najmanje stvari<br>do <em>celog svemira</em>",
};

export default function scale({ lang, topic, common }) {
  const items = Object.keys(SIZES.en).map((id) => {
    const t = topic(id);
    return { ...t, size: SIZES[lang][id], exp: Math.floor(Math.log10(t.sizeMeters)) };
  });
  return {
    template: "clip.html",
    out: `scale-${lang}`,
    data: { ...common, hook: HOOK[lang], items, per: 1.9, outro: 3.2 },
    images: items,
    meta: {
      title: "From the smallest thing to the whole universe in 30 seconds 🌌 #shorts",
      description:
        "Planck length → proton → atom → DNA → virus → red blood cell → ant → human → Great Pyramid → Mount Everest → Earth → Sun → Solar System → Milky Way → the observable universe.\n\n" +
        "61 powers of ten in 30 seconds. Every size checked, every topic marked by how sure science is.",
      tags: "#science #space #universe #scale #physics",
    },
  };
}
