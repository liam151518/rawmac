export const company = {
  legalName: "Rawmac Import & Distribution (Pty) Ltd",
  shortName: "Rawmac",
  tagline: "Engineering polymers. In stock. Nationwide.",
  founded: 1980,
  customers: "600+",
  cities: 4,
  chiMeiSince: 1980,
  enquiryEmail: "jeremy@rawmac.co.za",
  enquiryCcName: "Herman Botes",
} as const;

export const proof = [
  { value: "1980", label: "Founded" },
  { value: "4", label: "Cities" },
  { value: "600+", label: "Converters" },
  { value: "Chi Mei", label: "Since founding" },
] as const;

export const jobs = [
  {
    title: "Stock",
    line: "Named grades on the floor in Johannesburg, Cape Town, Durban, and Gqeberha.",
  },
  {
    title: "Spec",
    line: "Technical backup from people who have sold engineering polymers for decades.",
  },
  {
    title: "Ship",
    line: "Nationwide logistics. You need the resin, not a catalogue.",
  },
] as const;

export type Material = {
  id: string;
  family: string;
  brands: string;
  line: string;
  image: string;
  imageAlt: string;
};

export const materials: Material[] = [
  {
    id: "abs",
    family: "ABS / MABS",
    brands: "Polylac",
    line: "Housings, appliances, auto interiors. Low residual monomer, the Chi Mei workhorse.",
    image: "/materials/abs.jpg",
    imageAlt: "Natural white ABS pellets in a handful over a bulk pile",
  },
  {
    id: "asa",
    family: "ASA",
    brands: "Kibilac",
    line: "Weatherable outdoor parts that keep colour when GPPS would yellow.",
    image: "/materials/asa.jpg",
    imageAlt: "Coloured ASA-type resin pellets, the form used for outdoor mouldings",
  },
  {
    id: "san",
    family: "SAN",
    brands: "Kibisan",
    line: "Transparent cosmetics, food and water contact. Gloss, hardness, chemical bite.",
    image: "/materials/san.jpg",
    imageAlt: "Clear virgin pellets in an open bulk bag, the usual form of SAN",
  },
  {
    id: "gpps",
    family: "GPPS",
    brands: "Taitarex, Denka, Polyrex, Supreme, Astor",
    line: "Clear packaging and housewares from multiple styrenic houses.",
    image: "/materials/gpps.jpg",
    imageAlt: "Named pellet grades in glass cylinders, the way converters compare crystal PS",
  },
  {
    id: "qresin",
    family: "Q-resin / SBS",
    brands: "Kibiton, Denka",
    line: "Toughened styrenics for compounds and footwear.",
    image: "/materials/qresin.jpg",
    imageAlt: "Translucent elastomeric pellets used in toughened styrenic compounds",
  },
  {
    id: "hips",
    family: "HIPS",
    brands: "GPPC, Polyrex",
    line: "Fridge liners, cups, sheet. Impact polystyrene that processes clean.",
    image: "/materials/hips.jpg",
    imageAlt: "White impact-polystyrene pellets in bulk",
  },
  {
    id: "eps",
    family: "EPS",
    brands: "Taitacell, King Pearl",
    line: "Expandable bead for insulation and protective packaging.",
    image: "/materials/eps.jpg",
    imageAlt: "Moulded expanded polystyrene, the bead after it has done its job",
  },
  {
    id: "pmma",
    family: "PMMA / HI PMMA",
    brands: "Acryrex, Kaofu",
    line: "Optical sheet, lighting, signs, and impact-modified acrylic where it has to take a knock.",
    image: "/materials/pmma.jpg",
    imageAlt: "PMMA pearl beads, the resin before it is sheeted or moulded",
  },
  {
    id: "smma",
    family: "SMMA",
    brands: "Acrystex",
    line: "Clear, food-contact-friendly acrylic-like resin.",
    image: "/materials/smma.jpg",
    imageAlt: "Frosted clear pellets typical of SMMA and other optical styrenics",
  },
  {
    id: "pc",
    family: "PC / PC-ABS",
    brands: "Wonderlite, Wonderloy",
    line: "Tough transparent parts and thin-wall electronics alloys.",
    image: "/materials/pc.jpg",
    imageAlt: "Clear multiwall polycarbonate sheet coming off an extrusion line",
  },
  {
    id: "pa",
    family: "PA 6 / PA 66",
    brands: "Zissloy, Gramid",
    line: "Gears, under-bonnet, industrial nylons, including higher-heat 66.",
    image: "/materials/pa.jpg",
    imageAlt: "PA6 pellets, natural and glass-filled, beside a coin for scale",
  },
  {
    id: "pom",
    family: "POM",
    brands: "Kocetal",
    line: "Precision clips, gears, bearings. Dimensional nylon's quieter cousin.",
    image: "/materials/pom.jpg",
    imageAlt: "Natural engineering pellets with a scale rule, the usual POM feedstock",
  },
  {
    id: "pbt",
    family: "PBT",
    brands: "Spesin",
    line: "Electrical connectors and auto parts that need heat and dielectric strength.",
    image: "/materials/pbt.jpg",
    imageAlt: "Orange engineering granules on a process screen, typical PBT colour-in",
  },
  {
    id: "pp",
    family: "PP filled",
    brands: "Woori, Coflen, Calpet",
    line: "Mineral- and glass-filled polypropylene for stiff mouldings.",
    image: "/materials/pp.jpg",
    imageAlt: "Dark filled pellets in hand, the look of mineral-filled PP",
  },
  {
    id: "pe",
    family: "PE",
    brands: "HDPE, LLDPE",
    line: "Caps, crates, film, pipe. Commodity that still has to arrive on time.",
    image: "/materials/pe.jpg",
    imageAlt: "Open 25 kg LLDPE sack on a warehouse floor",
  },
  {
    id: "elastomer",
    family: "TPE / TPV / EVA",
    brands: "APC, and TPE/TPV lines",
    line: "Soft-touch, seals, overmoulding, foam and film.",
    image: "/materials/elastomer.jpg",
    imageAlt: "Palletised 25 kg sacks of plastomer granules, the form TPE and EVA arrive in",
  },
  {
    id: "urea",
    family: "Urea compound",
    brands: "Sprea",
    line: "Thermoset electrical and closures.",
    image: "/materials/urea.jpg",
    imageAlt: "Palletised resin sacks in a working warehouse",
  },
];

export const tickerGrades = [
  "Polylac",
  "Kibilac",
  "Kibisan",
  "Kibiton",
  "Acryrex",
  "Acrystex",
  "Wonderlite",
  "Wonderloy",
  "Zissloy",
  "Gramid",
  "Kocetal",
  "Spesin",
  "Taitarex",
  "Taitacell",
] as const;

export const principals = [
  "Chi Mei",
  "Kolon Plastics",
  "Denka",
  "Zig Sheng",
  "Woori Plastics",
  "SPL",
] as const;

export type Branch = {
  id: string;
  city: string;
  region: string;
  people: { name: string; email: string }[];
  tel: string;
  telHref: string;
  address: string[];
};

export const branches: Branch[] = [
  {
    id: "jhb",
    city: "Johannesburg",
    region: "Gauteng",
    people: [
      { name: "Herman Botes", email: "herman@rawmac.co.za" },
      { name: "Jeremy Goosen", email: "jeremy@rawmac.co.za" },
    ],
    tel: "+27 11 626 1030",
    telHref: "tel:+27116261030",
    address: ["44 Lower Germiston Rd", "Heriotdale", "Johannesburg 2094"],
  },
  {
    id: "ct",
    city: "Cape Town",
    region: "Western Cape",
    people: [
      { name: "Bronwyn October", email: "bronwyn@rawmac.co.za" },
      { name: "Zita Rodrigues", email: "ct@rawmac.co.za" },
    ],
    tel: "+27 21 933 3331",
    telHref: "tel:+27219333331",
    address: ["38 Glenhurst Road", "Beaconvale, Parow", "Cape Town"],
  },
  {
    id: "dbn",
    city: "Durban",
    region: "KwaZulu-Natal",
    people: [
      { name: "Muthu Sagree", email: "sagree@rawmac.co.za" },
      { name: "Roland Prinsloo", email: "" },
    ],
    tel: "+27 31 577 0505",
    telHref: "tel:+27315770505",
    address: ["Unit 3, 173 Rochdale Rd", "Springfield Park", "Durban"],
  },
  {
    id: "pe",
    city: "Gqeberha",
    region: "Eastern Cape",
    people: [
      { name: "Alinah Kasa", email: "alinah@rawmac.co.za" },
      { name: "Chantel Dugdale", email: "chantel@rawmac.co.za" },
    ],
    tel: "+27 11 626 1030",
    telHref: "tel:+27116261030",
    address: ["Alben Warehouse", "104 Swartkop St", "Gqeberha"],
  },
];
