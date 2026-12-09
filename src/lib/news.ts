import sekolah from "@/assets/sekolah.jpg.asset.json";
import gereja from "@/assets/gereja.jpg.asset.json";
import jalan from "@/assets/jalan.jpg.asset.json";
import bola from "@/assets/bola.jpg.asset.json";
import kuliner from "@/assets/kuliner.jpg.asset.json";
import type { RichNode } from './rich-text';
import { assetUrl } from './media-url';

export const categories = [
  { slug: "berita", name: "Berita" },
  { slug: "bisnis", name: "Bisnis" },
  { slug: "bola-sports", name: "Bola & Sports" },
  { slug: "entertainment", name: "Entertainment" },
  { slug: "food-travel", name: "Food & Travel" },
  { slug: "otomotif", name: "Otomotif" },
  { slug: "media-center", name: "Media Center" },
] as const;

export type Article = {
  seo_title?: string;
  seo_description?: string;
  published_at?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  author: string;
  image: string;
  cover_video?: string;
  body_rich?: RichNode | null;
  readMin: number;
  body: string[];
};

const img = { sekolah: assetUrl(sekolah.url), gereja: assetUrl(gereja.url), jalan: assetUrl(jalan.url), bola: assetUrl(bola.url), kuliner: assetUrl(kuliner.url) };

const lorem = (topic: string) => [
  `Sorotan publik terhadap ${topic} terus menguat dalam beberapa pekan terakhir. Warga dan sejumlah pemerhati kebijakan meminta adanya keterbukaan informasi dari pihak terkait.`,
  `Tim liputan Berita Meteor menemui beberapa narasumber di lapangan. Mereka menyampaikan bahwa persoalan ini sudah berlangsung cukup lama dan belum mendapat penanganan yang memadai.`,
  `"Kami hanya ingin ada kejelasan dan tindak lanjut nyata. Jangan sampai masyarakat terus menjadi pihak yang dirugikan," ujar salah satu warga saat ditemui.`,
  `Hingga berita ini diturunkan, redaksi masih berupaya meminta konfirmasi dari instansi terkait. Berita Meteor akan terus mengawal perkembangan kasus ini.`,
];

export const articles: Article[] = [
  { slug: "siswa-sdn-karangroto-belajar-di-ruang-rusak", title: "Siswa SDN Karangroto 01 Belajar di Ruang Rusak, Perpustakaan Terpaksa Jadi Kelas", excerpt: "Plafon jebol dan dinding retak membuat puluhan siswa harus berpindah ruang demi tetap bisa belajar.", category: "berita", date: "1 Desember 2026", author: "Redaksi Meteor", image: img.sekolah, readMin: 4, body: lorem("kondisi ruang kelas SDN Karangroto 01") },
  { slug: "rehabilitasi-gereja-blenduk-disorot", title: "Rehabilitasi Gereja Blenduk Senilai Rp26,2 Miliar Disorot, 6 Titik Kubah Dipertanyakan", excerpt: "Proyek pemugaran cagar budaya di Kota Lama Semarang menuai pertanyaan soal kualitas pengerjaan.", category: "berita", date: "17 November 2026", author: "Tim Investigasi", image: img.gereja, readMin: 6, body: lorem("proyek rehabilitasi Gereja Blenduk") },
  { slug: "proyek-jalan-banteng-raya-disorot", title: "Proyek Jalan Banteng Raya Senilai Rp2 Miliar Disorot, Pemasangan U-Ditch Dinilai Asal", excerpt: "Warga menilai pemasangan saluran tidak rapi dan berpotensi menimbulkan genangan.", category: "berita", date: "16 November 2026", author: "Redaksi Meteor", image: img.jalan, readMin: 3, body: lorem("proyek Jalan Banteng Raya") },
  { slug: "psis-menang-dramatis", title: "PSIS Semarang Menang Dramatis di Menit Akhir, Jatidiri Bergemuruh", excerpt: "Gol sundulan di masa injury time memastikan tiga poin penting bagi Laskar Mahesa Jenar.", category: "bola-sports", date: "15 November 2026", author: "Desk Olahraga", image: img.bola, readMin: 3, body: lorem("laga kandang PSIS Semarang") },
  { slug: "wisata-kuliner-malam-semarang", title: "Menyusuri Wisata Kuliner Malam Semarang: Dari Sate Kambing Hingga Lumpia Legendaris", excerpt: "Panduan rasa untuk para pemburu kuliner yang ingin menikmati kota saat malam tiba.", category: "food-travel", date: "12 November 2026", author: "Desk Lifestyle", image: img.kuliner, readMin: 5, body: lorem("geliat kuliner malam Semarang") },
  { slug: "audiensi-aliansi-kapak-bpk-jateng", title: "Audiensi Aliansi KAPAK dan Wartawan Berita Meteor dengan BPK Jateng", excerpt: "BPK berkomitmen menindaklanjuti laporan masyarakat terkait penggunaan anggaran daerah.", category: "berita", date: "11 November 2026", author: "Redaksi Meteor", image: img.gereja, readMin: 4, body: lorem("hasil audiensi dengan BPK Jawa Tengah") },
  { slug: "galian-c-rowosari-disorot", title: "Galian C Rowosari Disorot, Warga Keluhkan Debu dan Jalan Rusak", excerpt: "Lalu lalang truk pengangkut tanah membuat jalan kampung rusak parah.", category: "berita", date: "5 November 2026", author: "Redaksi Meteor", image: img.jalan, readMin: 3, body: lorem("aktivitas galian C di Rowosari") },
  { slug: "umkm-semarang-tembus-ekspor", title: "UMKM Semarang Tembus Pasar Ekspor, Omzet Naik Tiga Kali Lipat", excerpt: "Produk olahan lokal kini dinikmati konsumen di Asia Tenggara.", category: "bisnis", date: "3 November 2026", author: "Desk Ekonomi", image: img.kuliner, readMin: 4, body: lorem("perkembangan UMKM ekspor di Semarang") },
  { slug: "proyek-trotoar-pati-14-miliar", title: "Proyek Paving Block Trotoar Jalan P. Sudirman Pati Senilai Rp14,3 Miliar Dipertanyakan", excerpt: "Pengerjaan dinilai lambat dan sejumlah titik sudah mengalami kerusakan.", category: "berita", date: "10 Oktober 2026", author: "Tim Investigasi", image: img.jalan, readMin: 5, body: lorem("proyek trotoar di Pati") },
  { slug: "turnamen-futsal-pelajar", title: "Turnamen Futsal Pelajar Se-Jateng Resmi Dibuka, 64 Tim Bertanding", excerpt: "Ajang tahunan ini menjadi wadah pencarian bakat muda sepak bola daerah.", category: "bola-sports", date: "5 Oktober 2026", author: "Desk Olahraga", image: img.bola, readMin: 2, body: lorem("turnamen futsal pelajar Jawa Tengah") },
];

export const trending = articles.slice(0, 5);

export type Short = { id: string; src: string; poster: string; caption: string; author: string; likes: number; comments: { user: string; text: string }[] };

const v = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/";
export const shorts: Short[] = [
  { id: "s1", src: v + "ForBiggerBlazes.mp4", poster: img.jalan, caption: "Detik-detik kondisi jalan rusak di Rowosari 🚧 #beritameteor", author: "@beritameteor", likes: 1243, comments: [{ user: "andi_smg", text: "Semoga cepat diperbaiki" }] },
  { id: "s2", src: v + "ForBiggerEscapes.mp4", poster: img.gereja, caption: "Pesona Kota Lama Semarang sore hari ✨", author: "@beritameteor", likes: 3820, comments: [{ user: "rina.w", text: "Cantik banget!" }] },
  { id: "s3", src: v + "ForBiggerJoyrides.mp4", poster: img.bola, caption: "Suasana tribun Jatidiri saat gol kemenangan ⚽🔥", author: "@beritameteor", likes: 5310, comments: [] },
  { id: "s4", src: v + "ForBiggerFun.mp4", poster: img.kuliner, caption: "Kuliner malam yang wajib dicoba di Semarang 🍢", author: "@beritameteor", likes: 2190, comments: [{ user: "foodies_jateng", text: "Lokasinya di mana min?" }] },
];

export const catName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? slug;
