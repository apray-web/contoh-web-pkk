'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  Menu,
  X,
  Calendar,
  Eye,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
  Heart,
  Users,
  BookOpen,
  HomeIcon,
  Baby,
  Leaf,
  UtensilsCrossed,
  ShieldCheck,
  GraduationCap,
  HandHeart,
  Recycle,
} from 'lucide-react';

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

const pkkPrograms = [
  { icon: HomeIcon, label: "Penghayatan dan Pengamalan Pancasila", color: "bg-red-500" },
  { icon: BookOpen, label: "Gotong Royong", color: "bg-orange-500" },
  { icon: UtensilsCrossed, label: "Pangan", color: "bg-yellow-500" },
  { icon: GraduationCap, label: "Sandang", color: "bg-green-500" },
  { icon: ShieldCheck, label: "Perumahan dan Tata Ruang", color: "bg-teal-500" },
  { icon: Heart, label: "Pendidikan dan Keterampilan", color: "bg-cyan-500" },
  { icon: Users, label: "Kesehatan", color: "bg-blue-500" },
  { icon: Leaf, label: "Pengembangan Kehidupan Berkoperasi", color: "bg-emerald-500" },
  { icon: Baby, label: "Pelestarian Lingkungan Hidup", color: "bg-lime-500" },
  { icon: HandHeart, label: "Perencanaan Sehat", color: "bg-pink-500" },
];

const navItems = [
  { label: 'Beranda', href: '#beranda' },
  {
    label: 'Profil', href: '#profil', children: [
      { label: 'Sejarah PKK', href: '#sejarah' },
      { label: 'Visi & Misi', href: '#visi-misi' },
      { label: '10 Program PKK', href: '#program' },
      { label: 'Profil Ketua PKK', href: '#ketua' },
    ]
  },
  { label: 'Berita', href: '#berita' },
  { label: 'Galeri', href: '#galeri' },
  { label: 'Kontak', href: '#kontak' },
];

export default function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        setNews(data.news);
        setGallery(data.gallery);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const headlines = news.filter(n => n.isHeadline);

  const nextSlide = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % headlines.length);
  }, [headlines.length]);

  const prevSlide = useCallback(() => {
    setCurrentSlide(prev => (prev - 1 + headlines.length) % headlines.length);
  }, [headlines.length]);

  useEffect(() => {
    if (headlines.length === 0) return;
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, [headlines.length, nextSlide]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <div className="max-w-7xl mx-auto">
          {/* Top bar */}
          <div className="bg-[#a72583] text-white text-sm">
            <div className="max-w-7xl mx-auto px-4 py-1.5 flex items-center justify-between">
              <span className="hidden sm:inline">Website Resmi PKK Desa Babat, Kabupaten Tangerang</span>
              <span className="sm:hidden text-xs">PKK Desa Babat</span>
              <div className="flex items-center gap-3 text-xs">
                <a href="#" className="hover:underline flex items-center gap-1">
                  <Phone className="w-3 h-3" /> Hubungi
                </a>
                <a href="#" className="hover:underline flex items-center gap-1">
                  <Mail className="w-3 h-3" /> Email
                </a>
              </div>
            </div>
          </div>

          {/* Main nav */}
          <div className="px-4 flex items-center justify-between h-16">
            <a href="#beranda" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#a72583] flex-shrink-0">
                <Image
                  src="/images/pkk-logo.png"
                  alt="PKK Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-lg font-bold text-[#a72583] leading-tight">PKK-DESA BABAT</h1>
                <p className="text-[10px] text-gray-500 leading-tight hidden sm:block">Desa Babat, Kab. Tangerang</p>
              </div>
            </a>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map(item => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <a
                    href={item.href}
                    className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#a72583] transition-colors rounded-md hover:bg-pink-50 flex items-center gap-1"
                  >
                    {item.label}
                    {item.children && <ChevronDown className="w-3 h-3" />}
                  </a>
                  {item.children && activeDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 5 }}
                      className="absolute top-full left-0 bg-white shadow-lg rounded-lg border py-2 min-w-[200px] z-50"
                    >
                      {item.children.map(child => (
                        <a
                          key={child.label}
                          href={child.href}
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-pink-50 hover:text-[#a72583] transition-colors"
                        >
                          {child.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </div>
              ))}
            </nav>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-700 hover:text-[#a72583]"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile nav */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="lg:hidden overflow-hidden border-t"
              >
                <nav className="py-2 px-4 space-y-1">
                  {navItems.map(item => (
                    <div key={item.label}>
                      <a
                        href={item.href}
                        className="block px-3 py-2 text-sm font-medium text-gray-700 hover:text-[#a72583] hover:bg-pink-50 rounded-md"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        {item.label}
                      </a>
                      {item.children && (
                        <div className="ml-4 space-y-1">
                          {item.children.map(child => (
                            <a
                              key={child.label}
                              href={child.href}
                              className="block px-3 py-1.5 text-sm text-gray-500 hover:text-[#a72583] hover:bg-pink-50 rounded-md"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero Carousel */}
        <section id="beranda" className="relative">
          {headlines.length > 0 ? (
            <div className="relative h-[300px] sm:h-[400px] md:h-[500px] lg:h-[560px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={headlines[currentSlide]?.image || '/images/hero-banner.png'}
                    alt={headlines[currentSlide]?.title || 'PKK Desa Babat'}
                    fill
                    className="object-cover"
                    priority
                  />
                  <div className="hero-overlay absolute inset-0" />
                </motion.div>
              </AnimatePresence>

              {/* Hero content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10 md:p-16 text-white">
                <div className="max-w-7xl mx-auto">
                  <span className="inline-block bg-[#a72583] text-white text-xs font-semibold px-3 py-1 rounded-full mb-3">
                    Berita Headline
                  </span>
                  <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3 leading-tight max-w-3xl">
                    {headlines[currentSlide]?.title}
                  </h2>
                  <p className="text-sm sm:text-base text-gray-200 max-w-2xl line-clamp-2 hidden sm:block">
                    {headlines[currentSlide]?.excerpt}
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-sm text-gray-300">
                    <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {headlines[currentSlide]?.date}</span>
                    <span className="flex items-center gap-1"><Eye className="w-4 h-4" /> {headlines[currentSlide]?.readers} Pembaca</span>
                  </div>
                </div>
              </div>

              {/* Carousel controls */}
              <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-10 md:bottom-16 md:right-16 flex items-center gap-2">
                <button
                  onClick={prevSlide}
                  className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition-colors"
                  aria-label="Previous slide"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <div className="flex gap-1.5">
                  {headlines.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCurrentSlide(idx)}
                      className={`w-2 h-2 rounded-full transition-all ${idx === currentSlide ? 'bg-white w-6' : 'bg-white/50'}`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
                <button
                  onClick={nextSlide}
                  className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm transition-colors"
                  aria-label="Next slide"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          ) : (
            <div className="h-[300px] sm:h-[400px] md:h-[500px] lg:h-[560px] bg-gradient-to-br from-[#a72583] to-[#d457b5] flex items-center justify-center">
              <div className="text-center text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-4">PKK Desa Babat</h2>
                <p className="text-lg md:text-xl">Terwujudnya Masyarakat Kabupaten Tangerang yang Sejahtera dan Berdaya Saing</p>
              </div>
            </div>
          )}
        </section>

        {/* Visi Misi Section */}
        <section id="visi-misi" className="bg-[#fdf0f8] py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Visi & Misi</h2>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full" />
            </div>
            <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-pink-100"
              >
                <div className="w-14 h-14 bg-[#a72583] rounded-xl flex items-center justify-center mb-4">
                  <Eye className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#a72583] mb-3">Visi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Terwujudnya Masyarakat Kabupaten Tangerang yang Sejahtera dan Berdaya Saing melalui pemberdayaan perempuan dan kesejahteraan keluarga yang berkelanjutan.
                </p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 md:p-8 shadow-lg border border-pink-100"
              >
                <div className="w-14 h-14 bg-[#a72583] rounded-xl flex items-center justify-center mb-4">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-[#a72583] mb-3">Misi</h3>
                <ul className="text-gray-600 space-y-2 leading-relaxed">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#a72583] rounded-full mt-2 flex-shrink-0" />
                    Meningkatkan kualitas hidup keluarga melalui program pemberdayaan
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#a72583] rounded-full mt-2 flex-shrink-0" />
                    Memperkuat peran perempuan dalam pembangunan daerah
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#a72583] rounded-full mt-2 flex-shrink-0" />
                    Membangun sinergi antar stakeholder untuk kesejahteraan masyarakat
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#a72583] rounded-full mt-2 flex-shrink-0" />
                    Melestarikan nilai-nilai budaya dan kearifan lokal
                  </li>
                </ul>
              </motion.div>
            </div>
          </div>
        </section>

        {/* 10 Program PKK */}
        <section id="program" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">10 Program PKK</h2>
              <p className="text-gray-500 max-w-2xl mx-auto">Program utama Pemberdayaan dan Kesejahteraan Keluarga yang menjadi landasan kegiatan PKK</p>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full mt-4" />
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 md:gap-6">
              {pkkPrograms.map((program, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="group cursor-pointer"
                >
                  <div className="bg-white border-2 border-gray-100 rounded-2xl p-4 md:p-5 text-center hover:border-[#a72583] hover:shadow-lg transition-all duration-300 group-hover:-translate-y-1">
                    <div className={`w-12 h-12 ${program.color} rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform`}>
                      <program.icon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-gray-700 leading-tight">{program.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Berita Section */}
        <section id="berita" className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <span className="text-[#a72583] font-semibold text-sm uppercase tracking-wider">Berita & Inovasi</span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Berita PKK Desa Babat</h2>
              </div>
              <a href="#berita" className="hidden sm:flex items-center gap-1 text-[#a72583] font-medium text-sm hover:underline">
                Tampilkan Semua <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {loading ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm animate-pulse">
                    <div className="h-48 bg-gray-200" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-1/3" />
                      <div className="h-6 bg-gray-200 rounded" />
                      <div className="h-4 bg-gray-200 rounded w-2/3" />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {news.slice(0, 6).map((item, index) => (
                  <motion.article
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="bg-[#a72583] text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> {item.readers}</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#a72583] transition-colors leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 line-clamp-2">{item.excerpt}</p>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            <div className="sm:hidden mt-6 text-center">
              <a href="#berita" className="inline-flex items-center gap-1 text-[#a72583] font-medium text-sm hover:underline">
                Tampilkan Semua <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Galeri Kegiatan */}
        <section id="galeri" className="py-16 md:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#a72583] font-semibold text-sm uppercase tracking-wider">Dokumentasi</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Galeri Kegiatan</h2>
              <p className="text-gray-500 mt-2">Dokumentasi kegiatan PKK Desa Babat</p>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full mt-4" />
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} className="h-48 bg-gray-200 rounded-xl animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {gallery.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="group relative aspect-[4/3] rounded-xl overflow-hidden cursor-pointer"
                    onClick={() => setLightboxImage(item.image)}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                      <h4 className="text-white text-sm font-medium">{item.title}</h4>
                      <p className="text-gray-300 text-xs">{item.date}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Lightbox */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
              onClick={() => setLightboxImage(null)}
            >
              <button
                className="absolute top-4 right-4 text-white p-2 hover:bg-white/20 rounded-full transition-colors"
                onClick={() => setLightboxImage(null)}
                aria-label="Close lightbox"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="relative max-w-4xl max-h-[80vh] w-full aspect-video">
                <Image
                  src={lightboxImage}
                  alt="Gallery image"
                  fill
                  className="object-contain"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* CTA / Quote Section */}
        <section className="relative py-16 md:py-24 overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/hero-banner.png"
              alt="PKK Background"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[#a72583]/85" />
          </div>
          <div className="relative max-w-4xl mx-auto px-4 text-center text-white">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Recycle className="w-8 h-8" />
              </div>
              <blockquote className="text-2xl md:text-4xl font-bold mb-6 leading-tight">
                &ldquo;Terwujudnya Masyarakat Kabupaten Tangerang yang Sejahtera dan Berdaya Saing&rdquo;
              </blockquote>
              <p className="text-white/80 text-lg">— Visi PKK Kabupaten Tangerang</p>
            </motion.div>
          </div>
        </section>

        {/* Kontak Section */}
        <section id="kontak" className="py-16 md:py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <span className="text-[#a72583] font-semibold text-sm uppercase tracking-wider">Hubungi Kami</span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">Kontak & Informasi</h2>
              <div className="w-20 h-1 bg-[#a72583] mx-auto rounded-full mt-4" />
            </div>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <MapPin className="w-6 h-6 text-[#a72583]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Alamat</h3>
                <p className="text-sm text-gray-500">Jl. H. Somawinata No.1, Kadu Agung, Kec. Tigaraksa, Kab. Tangerang, Banten</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Phone className="w-6 h-6 text-[#a72583]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Telepon</h3>
                <p className="text-sm text-gray-500">08111-03-1632</p>
                <p className="text-xs text-gray-400 mt-1">(Hanya WA Teks)</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Mail className="w-6 h-6 text-[#a72583]" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-1">Email</h3>
                <p className="text-sm text-gray-500">helpdesk@tangerangkab.go.id</p>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main footer */}
          <div className="py-10 grid md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#d457b5]">
                  <Image
                    src="/images/pkk-logo.png"
                    alt="PKK Logo"
                    width={40}
                    height={40}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-[#d457b5]">PKK-DESA BABAT</h3>
                  <p className="text-xs text-gray-400">Desa Babat, Kab. Tangerang</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed">
                Website Resmi Tim Penggerak PKK Desa Babat, Kabupaten Tangerang. Terwujudnya Masyarakat Kabupaten Tangerang yang Sejahtera dan Berdaya Saing.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[#d457b5]">Web Terpadu</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Layanan Pengaduan', 'Layanan Informasi', 'Berita Daerah', 'Dokumentasi Hukum'].map(item => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#d457b5] transition-colors flex items-center gap-2">
                      <ExternalLink className="w-3 h-3" /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-[#d457b5]">Tautan Penting</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {['Visi & Misi', '10 Program PKK', 'Profil PKK', 'Kontak Kami'].map(item => (
                  <li key={item}>
                    <a href="#" className="hover:text-[#d457b5] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-3 h-3" /> {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="border-t border-gray-800 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-500">
            <p>Hak Cipta &copy; {new Date().getFullYear()} Pemerintah Kabupaten Tangerang, Semua Hak Dilindungi.</p>
            <p>PKK Desa Babat</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
