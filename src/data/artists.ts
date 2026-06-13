export type SocialLink = {
  label: string;
  url: string;
};

export type PricingItem = {
  service: string;
  simple: string;
  medium: string;
  hard: string;
};

export type PricingGroup = {
  title: string;
  items: PricingItem[];
};

export type PricingLegend = {
  code: "S" | "M" | "H";
  label: string;
};

export type OrderInfo = {
  whatsappLabel?: string;
  whatsappUrl?: string;
  payment?: string;
  process?: string[];
};

export type Artist = {
  slug: string;
  name: string;
  role: string;
  description: string;
  profileImage: string;
  categories: string[];
  portfolioImages: string[];
  portfolioStatus: "ready" | "coming-soon";
  socialLinks?: SocialLink[];
  storeTitle?: string;
  pricingLegend?: PricingLegend[];
  pricingGroups: PricingGroup[];
  orderInfo?: OrderInfo;
  notes: string[];
  merchAvailable: boolean;
};

export const ownerContact = {
  whatsappUrl: "https://wa.me/6281999104649",
};

const waffaPricingGroups: PricingGroup[] = [
  {
    title: "Regular",
    items: [
      {
        service: "Headshoot / Bust Up",
        simple: "15k",
        medium: "20k",
        hard: "25k",
      },
      { service: "Bodyshoot", simple: "30k", medium: "35k", hard: "40k" },
      { service: "Knee Up", simple: "50k", medium: "55k", hard: "60k" },
      { service: "Fullbody", simple: "80k", medium: "85k", hard: "90k" },
    ],
  },
  {
    title: "Chibi",
    items: [
      {
        service: "Chibi Headshoot / Bust Up",
        simple: "10k",
        medium: "15k",
        hard: "20k",
      },
      {
        service: "Chibi Bodyshoot",
        simple: "25k",
        medium: "30k",
        hard: "35k",
      },
      { service: "Chibi Knee Up", simple: "40k", medium: "45k", hard: "50k" },
      {
        service: "Chibi Full Body",
        simple: "55k",
        medium: "60k",
        hard: "65k",
      },
    ],
  },
  {
    title: "Furry",
    items: [
      {
        service: "Furry Headshoot / Bust Up",
        simple: "20k",
        medium: "25k",
        hard: "65k",
      },
      {
        service: "Furry Bodyshoot",
        simple: "55k",
        medium: "60k",
        hard: "65k",
      },
      { service: "Furry Knee Up", simple: "60k", medium: "65k", hard: "70k" },
      {
        service: "Furry Full Body",
        simple: "85k",
        medium: "90k",
        hard: "100k",
      },
    ],
  },
  {
    title: "Mecha",
    items: [
      {
        service: "Mecha Headshoot / Bust Up",
        simple: "25k",
        medium: "30k",
        hard: "35k",
      },
      {
        service: "Mecha Bodyshoot",
        simple: "60k",
        medium: "65k",
        hard: "70k",
      },
      { service: "Mecha Knee Up", simple: "65k", medium: "70k", hard: "75k" },
      {
        service: "Mecha Full Body",
        simple: "90k",
        medium: "95k",
        hard: "100k",
      },
    ],
  },
];

export const artists: Artist[] = [
  {
    slug: "khanza",
    name: "Khanza",
    role: "Commission Artist",
    description:
      "Artist commission yang portfolio dan price list-nya akan segera dilengkapi. Halaman ini sudah siap untuk menampung contoh karya, kategori, dan informasi order nanti.",
    profileImage: "/artists/khanza/profile.png",
    categories: ["Illustration", "Character Art", "Coming Soon"],
    portfolioImages: [
      "/artists/khanza/porto_1.png",
      "/artists/khanza/porto_2.png",
      "/artists/khanza/porto_3.png",
    ],
    portfolioStatus: "coming-soon",
    socialLinks: [],
    pricingGroups: [],
    orderInfo: {},
    notes: [],
    merchAvailable: true,
  },
  {
    slug: "waffa",
    name: "Waffa",
    role: "Illustration, Chibi, Furry, and Mecha Artist",
    description:
      "Artist commission dengan pilihan regular, chibi, furry, dan mecha. Cocok untuk character art, request style, dan artwork yang bisa dilanjutkan menjadi custom merch.",
    profileImage: "/artists/waffa/profile.png",
    categories: ["Regular", "Chibi", "Furry", "Mecha"],
    portfolioImages: [
      "/artists/waffa/porto_1.png",
      "/artists/waffa/porto_2.png",
      "/artists/waffa/porto_3.png",
    ],
    portfolioStatus: "ready",
    socialLinks: [],
    storeTitle: "WAFFA'S STORE",
    pricingLegend: [
      { code: "S", label: "Simple rendering" },
      { code: "M", label: "Medium rendering" },
      { code: "H", label: "Hard rendering" },
    ],
    pricingGroups: waffaPricingGroups,
    orderInfo: {
      whatsappLabel: "wa.me/6281999104649",
      whatsappUrl: ownerContact.whatsappUrl,
      payment: "DANA",
      process: [
        "Menerima pesanan via WhatsApp",
        "Transaksi dimulai setelah deal sketsa",
        "Free revisi sketch",
      ],
    },
    notes: [
      "Couple: dua kali lipat harga satuan.",
      "Secret / Adult / NSFW / Hardgore / Guro: 5x lipat dari harga lain.",
      "Payment menggunakan DANA.",
      "Transaksi dimulai setelah deal sketsa.",
      "Boleh tanya-tanya jika masih bingung.",
      "Free revisi sketch.",
      "Client boleh memberi kritik jika merasa kurang puas dengan hasil.",
      "Boleh request art style.",
    ],
    merchAvailable: true,
  },
];

export function getArtistBySlug(slug: string) {
  return artists.find((artist) => artist.slug === slug);
}
