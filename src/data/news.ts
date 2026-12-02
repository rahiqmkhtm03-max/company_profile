export interface NewsArticle {
  id: string;
  slug: string;
  category: string;
  publishedAt: string;
  title: string;
  excerpt: string;
  content: string[];
  thumbnailPath: string;
  thumbnailAlt: string;
  author: string;
  status: "published" | "draft";
}

export const dummyNewsArticles: NewsArticle[] = [
  {
    id: "news-1",
    slug: "strategi-migrasi-hybrid-cloud-tanpa-disrupsi-operasional",
    category: "Cloud Tech",
    publishedAt: "24 Oktober 2024",
    title:
      "Strategi Migrasi Hybrid Cloud Tanpa Disrupsi Operasional bagi Korporasi",
    excerpt:
      "Panduan praktis mitigasi risiko downtime dan optimasi biaya infrastruktur TI pada era multi-cloud dengan protokol rollback otomatis.",
    content: [
      "Modernisasi infrastruktur menuju arsitektur hybrid cloud menjadi prioritas utama bagi perusahaan enterprise yang mengelola beban kerja kritikal dengan standar ketersediaan tinggi.",
      "Pendekatan bertahap (strangler fig pattern) memungkinkan organisasi memindahkan modul layanan secara terukur tanpa menghentikan sistem inti yang sedang berjalan. Setiap tahap diuji melalui shadow traffic dan observabilitas metrik real-time.",
      "Dengan menggabungkan pipeline CI/CD terotomasi serta protokol rollback instan, tim TI dapat menjaga SLA di atas 99,99% sekaligus menekan pemborosan biaya komputasi cloud hingga 35%.",
    ],
    thumbnailPath: "/images/news-cloud.svg",
    thumbnailAlt:
      "Ilustrasi infrastruktur server hybrid cloud dan konektivitas jaringan korporasi",
    author: "Tim Cloud Architecture Belways",
    status: "published",
  },
  {
    id: "news-2",
    slug: "menghadapi-regulasi-uu-pdp-penguatan-tata-kelola-data",
    category: "Keamanan Siber",
    publishedAt: "18 Oktober 2024",
    title:
      "Menghadapi Regulasi UU PDP: Langkah Nyata Penguatan Tata Kelola Data Perusahaan",
    excerpt:
      "Langkah terukur yang wajib diambil direksi dan divisi TI dalam memproteksi aset data pelanggan serta menghindari sanksi administratif kepatuhan.",
    content: [
      "Pemberlakuan Undang-Undang Perlindungan Data Pribadi (UU PDP) menuntut kesiapan teknis dan tata kelola yang menyeluruh bagi seluruh pengelola data korporasi di Indonesia.",
      "Organisasi perlu memetakan alur siklus hidup data (data lineage), menerapkan enkripsi end-to-end baik saat transit maupun tersimpan (at rest), serta mengadopsi prinsip akses minimum berbasis peran (Zero-Trust & RBAC).",
      "Selain aspek teknologi, kesiapan audit kepatuhan berkala dan simulasi respons insiden memastikan perusahaan tetap tangguh menghadapi potensi ancaman siber modern.",
    ],
    thumbnailPath: "/images/news-security.svg",
    thumbnailAlt:
      "Ilustrasi perisai keamanan siber dan kepatuhan regulasi perlindungan data pribadi",
    author: "Tim Cybersecurity & Governance Belways",
    status: "published",
  },
  {
    id: "news-3",
    slug: "pemanfaatan-ai-generatif-otomasi-alur-kerja-finansial",
    category: "AI Terapan",
    publishedAt: "05 Oktober 2024",
    title:
      "Pemanfaatan AI Generatif dalam Otomasi Alur Kerja Operasional Finansial",
    excerpt:
      "Kajian implementasi otomasi cerdas yang terbukti meningkatkan efisiensi proses audit rekonsiliasi dan verifikasi dokumen hingga 40%.",
    content: [
      "Penerapan kecerdasan buatan di sektor korporasi kini bergeser dari eksperimen menuju integrasi langsung ke dalam proses operasional inti seperti verifikasi dokumen, analitika risiko, dan rekonsiliasi transaksi.",
      "Dengan arsitektur Retrieval-Augmented Generation (RAG) yang berjalan di lingkungan privat enterprise, model AI mampu memproses dokumen internal tanpa membocorkan data sensitif ke pihak eksternal.",
      "Hasil implementasi pada klien institusi keuangan menunjukkan percepatan waktu pemrosesan dokumen hingga 40% dengan akurasi validasi yang konsisten dan jejak audit yang transparan.",
    ],
    thumbnailPath: "/images/news-ai.svg",
    thumbnailAlt:
      "Ilustrasi dasbor analitika data dan pemanfaatan AI generatif pada sektor finansial",
    author: "Tim Data & AI Engineering Belways",
    status: "published",
  },
];
