export interface ServiceItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  ctaLabel: string;
  icon: "cloud" | "terminal" | "lock" | "insights" | "cable" | "manage_accounts";
}

export interface StrengthItem {
  title: string;
  description: string;
  icon: "cloud_sync" | "shield" | "support_agent";
}

export interface MetricItem {
  value: string;
  label: string;
}

export const siteConfig = {
  companyName: "Belways",
  legalName: "PT Belways Solusi Digital",
  businessField: "Solusi Bisnis & Transformasi Digital Enterprise",
  foundedYear: 2012,
  logo: {
    src: "/images/belways-logo.svg",
    alt: "Logo Belways",
  },
  seo: {
    title: "Belways — Transformasi Digital & Solusi IT Enterprise Indonesia",
    description:
      "Belways mendampingi perusahaan enterprise dan berkembang dalam mengintegrasikan teknologi cloud, pengembangan aplikasi kustom, dan optimasi arsitektur digital sejak 2012.",
  },
  navigation: [
    { label: "Beranda", href: "/#beranda", key: "beranda" },
    { label: "Tentang Kami", href: "/#tentang-kami", key: "tentang-kami" },
    { label: "Layanan", href: "/#layanan", key: "layanan" },
    { label: "Berita", href: "/#berita", key: "berita" },
    { label: "Kontak", href: "/#kontak", key: "kontak" },
  ],
  hero: {
    badge: "Transformasi Digital & Enterprise IT",
    title: "Transformasi Digital Terpercaya untuk Akselerasi Bisnis Indonesia",
    subtitle:
      "Belways mendampingi perusahaan enterprise dan berkembang dalam mengintegrasikan teknologi cloud, pengembangan aplikasi kustom, dan optimasi arsitektur digital sejak 2012.",
    primaryCta: {
      label: "Jadwalkan Konsultasi",
      href: "#kontak",
    },
    secondaryCta: {
      label: "Jelajahi Solusi Kami",
      href: "#layanan",
    },
    image: {
      src: "/images/hero-office.svg",
      alt: "Arsitektur transformasi digital dan konsultasi teknologi Belways",
    },
    slaBadge: "Tier-1 SLA 99.99%",
    securityCard: {
      title: "Enterprise Grade Security",
      subtitle: "ISO 27001 Certified & Regulatory Compliant",
    },
    metrics: [
      { value: "99.8%", label: "Kepuasan Klien" },
      { value: "120+", label: "Proyek Terselesaikan" },
      { value: "12+", label: "Tahun Pengalaman" },
    ] as MetricItem[],
  },
  about: {
    badge: "TENTANG BELWAYS",
    title: "Mitra Strategis Pertumbuhan Teknologi Sejak 2012",
    lead: "Belways mendampingi perusahaan enterprise dan berkembang dalam mengintegrasikan teknologi cloud, pengembangan aplikasi kustom, dan optimasi arsitektur digital sejak 2012.",
    body: "Kami memadukan ketajaman arsitektur rekayasa perangkat lunak modern, protokol keamanan ketat, dan metodologi gesit (Agile) guna memastikan inisiatif transformasi menghasilkan nilai komersial nyata serta efisiensi berkelanjutan.",
    image: {
      src: "/images/about-team.svg",
      alt: "Tim konsultan dan engineer Belways merancang arsitektur sistem enterprise",
    },
    statBadge: {
      title: "50+ Engineer",
      subtitle: "Bersertifikasi AWS, Azure & CISSP",
    },
    strengths: [
      {
        title: "Arsitektur Skalabel & Andal",
        description:
          "Sistem dirancang untuk ekspansi tanpa batas dengan arsitektur microservices dan komitmen zero-downtime.",
        icon: "cloud_sync",
      },
      {
        title: "Keamanan Data Standar Global",
        description:
          "Kepatuhan ketat terhadap UU Perlindungan Data Pribadi (PDP), regulasi OJK/BI, dan sertifikasi ISO 27001.",
        icon: "shield",
      },
      {
        title: "Dukungan Penuh & Pendampingan 24/7",
        description:
          "Tim engineer, site reliability engineer (SRE), dan analis berdedikasi responsif sepanjang waktu menjaga stabilitas bisnis Anda.",
        icon: "support_agent",
      },
    ] as StrengthItem[],
  },
  services: {
    badge: "LAYANAN UNGGULAN",
    title: "Solusi Komprehensif untuk Setiap Tahap Evolusi Bisnis",
    subtitle:
      "Dari peremajaan sistem warisan (legacy) hingga adopsi arsitektur data prediktif cerdas, kami merancang fondasi digital masa depan perusahaan Anda.",
    items: [
      {
        id: "cloud",
        badge: "Cloud Core",
        title: "Cloud & DevOps Architecture",
        description:
          "Migrasi cloud terencana, strategi multi-cloud berkinerja tinggi pada AWS, GCP, dan Microsoft Azure dengan pipeline CI/CD terotomasi penuh.",
        ctaLabel: "Pelajari Arsitektur",
        icon: "cloud",
      },
      {
        id: "software",
        badge: "Software",
        title: "Custom Enterprise Software",
        description:
          "Pengembangan aplikasi inti bisnis tailor-made, solusi ERP terintegrasi, modular core banking platform, dan portal eksekutif berperforma kilat.",
        ctaLabel: "Pelajari Software",
        icon: "terminal",
      },
      {
        id: "cyber",
        badge: "Keamanan",
        title: "Cybersecurity & Data Governance",
        description:
          "Audit kerentanan berkala, arsitektur perimeter Zero-Trust, penetration testing, serta pemenuhan regulasi perlindungan data pribadi nasional.",
        ctaLabel: "Audit Keamanan",
        icon: "lock",
      },
      {
        id: "ai",
        badge: "Kecerdasan Data",
        title: "AI & Data Analytics Platform",
        description:
          "Otomatisasi intelijen bisnis, visualisasi metrik real-time, data warehousing terpusat, dan predictive AI engine untuk keputusan strategis akurat.",
        ctaLabel: "Eksplorasi Analitika",
        icon: "insights",
      },
      {
        id: "api",
        badge: "Integrasi",
        title: "API & Legacy Modernization",
        description:
          "Koneksi ekosistem mikroservis mulus, bridging sistem legacy perbankan atau manufaktur menuju API terbuka yang aman dan modular.",
        ctaLabel: "Solusi Modernisasi",
        icon: "cable",
      },
      {
        id: "advisory",
        badge: "Advisory",
        title: "IT Strategy & Managed Services",
        description:
          "Layanan CTO-as-a-Service, audit tata kelola TI korporat, pemeliharaan infrastruktur proaktif, dan optimalisasi belanja modal teknologi.",
        ctaLabel: "Konsultasi Strategi",
        icon: "manage_accounts",
      },
    ] as ServiceItem[],
  },
  news: {
    badge: "BERITA & ARTIKEL TERBARU",
    title: "Wawasan Terkini Seputar Transformasi Digital",
    subtitle:
      "Analisis industri mendalam, studi kasus arsitektur, dan panduan regulasi teknologi dari para pakar Belways.",
    viewAllLabel: "Lihat Semua Berita",
  },
  contact: {
    badge: "HUBUNGI KAMI",
    title: "Siap Memulai Transformasi Digital Anda Bersama Kami?",
    subtitle:
      "Konsultasikan kebutuhan spesifik sistem informasi dan infrastruktur organisasi Anda bersama konsultan teknis kami.",
    officeName: "Kantor Pusat Jakarta",
    buildingName: "Menara Sudirman — Koridor SCBD",
    address:
      "Jl. Jend. Sudirman Kav. 52-53 No. 60, RT.5/RW.3, Senayan, Kec. Kby. Baru, Kota Jakarta Selatan, DKI Jakarta 12190",
    operatingHours: "Senin – Jumat: 08:30 – 17:30 WIB",
    phonePrimary: "+62 21 5088 9200",
    phoneWhatsapp: "+62 811 8899 220",
    emailPrimary: "info@belways.co.id",
    emailSales: "sales@belways.co.id",
    maps: {
      shareUrl:
        "https://www.google.com/maps/place/Jl.+Jend.+Sudirman+kav+52-53+No.60,+RT.5%2FRW.3,+Senayan,+Kec.+Kby.+Baru,+Kota+Jakarta+Selatan,+Daerah+Khusus+Ibukota+Jakarta+12190/@-6.2247448,106.8107408,17z/data=!3m1!4b1!4m6!3m5!1s0x2e69f1513cb56113:0x2391f16d3124db69!8m2!3d-6.2247448!4d106.8107408!16s%2Fg%2F11y4560p3b",
      embedUrl:
        "https://maps.google.com/maps?q=-6.2247448,106.8107408&hl=id&z=16&output=embed",
      districtLabel: "SCBD Corridor & Financial District",
    },
    trustBadge: {
      title: "Respon Garansi 24 Jam",
      subtitle: "Non-Disclosure Agreement (NDA) Terjamin",
    },
  },
  footer: {
    description:
      "Mitra transformasi digital dan penyedia solusi teknologi informasi terintegrasi untuk korporasi, institusi, dan pemerintahan di seluruh Asia Tenggara.",
    mainServices: [
      "Arsitektur & Modernisasi Cloud",
      "Integrasi Enterprise & API",
      "Keamanan Siber & Audit Kepatuhan",
      "Pengembangan Solusi Kustom",
      "Analitika Data & Kecerdasan AI",
    ],
    corporateAddress:
      "Jl. Jend. Sudirman Kav. 52-53 No. 60, Senayan, Kebayoran Baru, Jakarta Selatan 12190",
    corporatePhone: "+62 21 5567 8900",
    corporateEmail: "corporate@belways.co.id",
    copyright: "© 2026 PT Belways Solusi Digital. Hak cipta dilindungi undang-undang.",
  },
};
