import { NextResponse } from 'next/server';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readers: number;
  image: string;
  isHeadline?: boolean;
}

interface GalleryItem {
  id: number;
  title: string;
  image: string;
  date: string;
}

const newsData: NewsItem[] = [
  {
    id: 1,
    title: "Monitoring pelaksanaan Outbreak Response Immunization (ORI) Campak di Desa Babat",
    excerpt: "Monitoring pelaksanaan Outbreak Response Immunization (ORI) Campak terus dilakukan oleh Tim Penggerak PKK Desa Babat melalui sinergi seluruh Pokja I, untuk memastikan cakupan imunisasi yang optimal bagi masyarakat.",
    category: "Kegiatan PKK",
    date: "13 Apr 2026",
    readers: 60,
    image: "/images/news-ori.png",
    isHeadline: true,
  },
  {
    id: 2,
    title: "Rapat Kerja Daerah (RAKERDA) PKK Tingkat Kabupaten Tangerang",
    excerpt: "Rapat Kerja Daerah (RAKERDA) PKK Tingkat Kabupaten Tangerang merupakan kegiatan strategis yang dilaksanakan oleh Tim Penggerak PKK Kabupaten Tangerang sebagai momentum penting dalam memperkuat peran gerakan PKK.",
    category: "Kegiatan PKK",
    date: "01 Apr 2026",
    readers: 80,
    image: "/images/news-rakerda.png",
    isHeadline: true,
  },
  {
    id: 3,
    title: "Santunan Anak Yatim Piatu TP. PKK dan DWP Desa Babat",
    excerpt: "TP. PKK bersama Dharma Wanita Persatuan (DWP) Desa Babat melaksanakan kegiatan santunan bagi anak-anak yatim piatu sebagai bentuk kepedulian dan kebersamaan dalam membangun solidaritas sosial.",
    category: "Kegiatan PKK",
    date: "06 Mar 2026",
    readers: 96,
    image: "/images/news-santunan.png",
    isHeadline: true,
  },
  {
    id: 4,
    title: "Berbagi Takjil Gratis oleh TP PKK Desa Babat",
    excerpt: "Ketua TP PKK Desa Babat bersama pengurus melaksanakan kegiatan berbagi takjil gratis kepada masyarakat sebagai bentuk kepedulian di bulan suci Ramadhan.",
    category: "Kegiatan PKK",
    date: "15 Feb 2026",
    readers: 120,
    image: "/images/news-takjil.png",
  },
  {
    id: 5,
    title: "TP PKK Desa Babat Raih Juara Umum Lomba 10 Program PKK",
    excerpt: "Tim Penggerak PKK Desa Babat dan Kelurahan Babakan berhasil meraih Juara Umum dalam pelaksanaan 10 Program PKK tingkat Kabupaten Tangerang.",
    category: "Prestasi",
    date: "20 Jan 2026",
    readers: 150,
    image: "/images/news-juara.png",
    isHeadline: true,
  },
  {
    id: 6,
    title: "TP PKK Desa Babat Raih Juara 1 Lomba Senam Kreasi Tangerang Gemilang",
    excerpt: "Tim Penggerak PKK Desa Babat berhasil meraih Juara 1 dalam Lomba Senam Kreasi Tangerang Gemilang yang diselenggarakan oleh Pemerintah Kabupaten Tangerang.",
    category: "Prestasi",
    date: "10 Jan 2026",
    readers: 135,
    image: "/images/news-senam.png",
    isHeadline: true,
  },
];

const galleryData: GalleryItem[] = [
  {
    id: 1,
    title: "Pelatihan Keterampilan Anggota PKK",
    image: "/images/gallery-pelatihan.png",
    date: "15 Mar 2026",
  },
  {
    id: 2,
    title: "Tanaman Toga PKK Desa Babat",
    image: "/images/gallery-toga.png",
    date: "10 Mar 2026",
  },
  {
    id: 3,
    title: "Kunjungan Kerja Bina Wilayah",
    image: "/images/gallery-kunjungan.png",
    date: "05 Mar 2026",
  },
  {
    id: 4,
    title: "Rakerda PKK Kabupaten Tangerang",
    image: "/images/news-rakerda.png",
    date: "01 Apr 2026",
  },
  {
    id: 5,
    title: "Santunan Anak Yatim Piatu",
    image: "/images/news-santunan.png",
    date: "06 Mar 2026",
  },
  {
    id: 6,
    title: "Lomba Senam Kreasi",
    image: "/images/news-senam.png",
    date: "10 Jan 2026",
  },
];

export async function GET() {
  return NextResponse.json({
    news: newsData,
    gallery: galleryData,
  });
}
