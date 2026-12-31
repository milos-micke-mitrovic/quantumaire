// Long-form (16:9, ~3 min) "From the Planck length to the edge of the
// universe": 48 topics, smallest to largest, each with its size and the
// site's own tagline. Template: video/clip-wide.html. Made for YouTube
// long-form, where the description link to the site is clickable.
const SIZES = {
  planck_length: ["1.6 × 10⁻³⁵ m", "1,6 × 10⁻³⁵ m"],
  quark: ["under 10⁻¹⁸ m", "manje od 10⁻¹⁸ m"],
  proton: ["1.7 × 10⁻¹⁵ m", "1,7 × 10⁻¹⁵ m"],
  atomic_nucleus: ["about 10⁻¹⁴ m", "oko 10⁻¹⁴ m"],
  atom: ["0.1 nanometre", "0,1 nanometar"],
  water_molecule: ["0.28 nanometres", "0,28 nanometara"],
  dna: ["2 nanometres wide", "širine 2 nanometra"],
  ribosome: ["25 nanometres", "25 nanometara"],
  virus: ["100 nanometres", "100 nanometara"],
  visible_light: ["wave about 550 nanometres", "talas oko 550 nanometara"],
  bacterium: ["2 micrometres", "2 mikrometra"],
  red_blood_cell: ["7.5 micrometres", "7,5 mikrometara"],
  cell: ["about 10 micrometres", "oko 10 mikrometara"],
  pollen_grain: ["about 25 micrometres", "oko 25 mikrometara"],
  tardigrade: ["0.5 mm", "0,5 mm"],
  ant: ["5 mm", "5 mm"],
  house_mouse: ["8 cm", "8 cm"],
  human: ["1.7 m tall", "visine 1,7 m"],
  blue_whale: ["25 m long", "dužine 25 m"],
  statue_of_liberty: ["93 m tall", "visine 93 m"],
  pyramid: ["139 m tall", "visine 139 m"],
  eiffel_tower: ["330 m tall", "visine 330 m"],
  oumuamua: ["about 400 m long", "dužine oko 400 m"],
  burj_khalifa: ["828 m tall", "visine 828 m"],
  mount_everest: ["8,849 m tall", "visine 8.849 m"],
  mariana_trench: ["10,935 m deep", "dubine 10.935 m"],
  ceres: ["939 km across", "prečnika 939 km"],
  pluto: ["2,377 km across", "prečnika 2.377 km"],
  moon: ["3,475 km across", "prečnika 3.475 km"],
  mars: ["6,779 km across", "prečnika 6.779 km"],
  earth: ["12,742 km across", "prečnika 12.742 km"],
  neptune: ["49,244 km across", "prečnika 49.244 km"],
  jupiter: ["139,820 km across", "prečnika 139.820 km"],
  saturn_rings: ["273,550 km across", "prečnika 273.550 km"],
  sun: ["1.39 million km", "1,39 miliona km"],
  betelgeuse: ["about 1 billion km", "oko milijardu km"],
  uy_scuti: ["about 1.3 billion km", "oko 1,3 milijarde km"],
  solar_system: ["9 billion km (to Neptune)", "9 milijardi km (do Neptuna)"],
  light_year: ["9.46 trillion km", "9,46 biliona km"],
  oort_cloud: ["about 3 light-years", "oko 3 svetlosne godine"],
  pillars_of_creation: ["about 4 light-years tall", "visine oko 4 svetlosne godine"],
  orion_nebula: ["24 light-years", "24 svetlosne godine"],
  omega_centauri: ["150 light-years", "150 svetlosnih godina"],
  milky_way: ["100,000 light-years", "100.000 svetlosnih godina"],
  andromeda: ["220,000 light-years", "220.000 svetlosnih godina"],
  local_group: ["10 million light-years", "10 miliona svetlosnih godina"],
  laniakea_supercluster: ["520 million light-years", "520 miliona svetlosnih godina"],
  observable_universe: ["93 billion light-years", "93 milijarde svetlosnih godina"],
};
// Chapter starts = item index × 3.8 s (YouTube needs ≥ 10 s per chapter).
const CHAPTERS = `${"▶ Every topic, with facts and sources: https://quantumaire.space"}\n\nChapters:\n0:00 Particles & the Planck length\n0:15 Atoms & molecules\n0:30 Viruses & cells\n0:53 Tiny animals to humans\n1:12 Landmarks & mountains\n1:38 Moons & planets\n2:09 Stars\n2:20 Solar System & light-years\n2:32 Nebulae & star clusters\n2:43 Galaxies to the observable universe`;
const HOOK = {
  en: "From the Planck length to the <em>edge of the universe</em>",
  sr: "Od Plankove dužine do <em>ivice svemira</em>",
};

export default function scaleLong({ lang, topic, common }) {
  const li = lang === "sr" ? 1 : 0;
  const items = Object.keys(SIZES).map((id) => {
    const t = topic(id);
    return { ...t, size: SIZES[id][li], exp: Math.floor(Math.log10(t.sizeMeters)) };
  });
  const names = items.map((i) => i.name);
  return {
    template: "clip-wide.html",
    viewport: { width: 1920, height: 1080 },
    out: `scale-long-${lang}`,
    data: { ...common, hook: HOOK[lang], items, per: 3.8, outro: 5 },
    images: items,
    meta: {
      title: "From the Planck Length to the Edge of the Universe — 48 Things Compared by Size",
      description:
        "A journey through 61 powers of ten, from the smallest length physics can talk about to the whole observable universe — every size checked, and every topic labelled by how sure science is (fact, established theory, probable theory or speculative).\n\n" +
        CHAPTERS + "\n\n" + names.join(" → ") + "\n\n" +
        "Each one has its own page with facts, comparisons and sources on quantumaire.space — free, no sign-up.",
      tags: "#science #space #universe #scalecomparison #physics #astronomy",
    },
  };
}
