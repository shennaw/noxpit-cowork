'use client';

import { useRef, useEffect, useCallback, useState } from 'react';
import ProductSvg from '@/components/ui/ProductSvg';

interface Slide {
  gradient: string;
  badge: { text: string; dotColor: string };
  title: React.ReactNode;
  description: string;
  primaryBtn: { text: string; className?: string };
  secondaryBtn: { text: string };
  card: {
    imgBg: string;
    imgContent: React.ReactNode;
    title: string;
    type: string;
    price: string;
    priceColor: string;
    btnText: string;
    btnBg: string;
  };
  floatingBadges?: React.ReactNode;
}

const slides: Slide[] = [
  {
    gradient: 'bg-gradient-to-br from-future-blue to-[#00b4d8]',
    badge: { text: 'New Collection Available', dotColor: 'bg-[#4caf50]' },
    title: <>Temukan <span className="text-atomic-pink">Spare Part</span> Terbaik untuk Motor Anda</>,
    description: 'Kualitas tinggi dengan harga terbaik. Pengalaman belanja suku cadang motor yang menarik dan modern.',
    primaryBtn: { text: 'Shop Now' },
    secondaryBtn: { text: 'View Catalog' },
    card: {
      imgBg: 'bg-gray-100',
      imgContent: <ProductSvg type="gear-large" size={200} />,
      title: 'Gear Set Honda REVO',
      type: 'CVT / Transmission',
      price: 'Rp 285.000',
      priceColor: 'text-future-blue',
      btnText: 'Order Now',
      btnBg: 'bg-atomic-pink',
    },
    floatingBadges: (
      <>
        <div className="absolute -top-5 -left-10 bg-white rounded-2xl px-5 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center gap-3">
          <div className="w-10 h-10 min-w-[40px] rounded-full flex items-center justify-center bg-future-blue-light">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0091d0" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></svg>
          </div>
          <div>
            <div className="font-semibold text-[13px] leading-tight">500+</div>
            <div className="text-gray-500 text-[11px] leading-tight">Products</div>
          </div>
        </div>
        <div className="absolute -bottom-5 -right-10 bg-white rounded-2xl px-5 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.1)] flex items-center gap-3">
          <div className="w-10 h-10 min-w-[40px] rounded-full flex items-center justify-center bg-atomic-pink-light">
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="#f287b7" strokeWidth="2"><path d="M20 6l-10 8L0 6M0 6v10h20V6" /></svg>
          </div>
          <div>
            <div className="font-semibold text-[13px] leading-tight">Free Shipping</div>
            <div className="text-gray-500 text-[11px] leading-tight">Orders &gt; 500K</div>
          </div>
        </div>
      </>
    ),
  },
  {
    gradient: 'bg-gradient-to-br from-atomic-pink to-[#e874a8]',
    badge: { text: 'Limited Time Offer', dotColor: 'bg-[#fdd835]' },
    title: <>Diskon <span className="text-white bg-black/15 px-3 py-0.5 rounded-lg">20%</span> Untuk Pembelian Pertama</>,
    description: 'Gunakan kode NOXPIT20 saat checkout. Berlaku untuk semua kategori produk suku cadang motor.',
    primaryBtn: { text: 'Claim Discount', className: 'text-atomic-pink' },
    secondaryBtn: { text: 'Learn More' },
    card: {
      imgBg: 'bg-atomic-pink-light',
      imgContent: <ProductSvg type="discount" size={180} />,
      title: 'Promo Spesial Maret',
      type: 'Semua Kategori Produk',
      price: 'NOXPIT20',
      priceColor: 'text-atomic-pink',
      btnText: 'Use Code',
      btnBg: 'bg-future-blue',
    },
  },
  {
    gradient: 'bg-gradient-to-br from-break-purple to-[#9c8cc5]',
    badge: { text: 'Kategori Populer', dotColor: 'bg-atomic-pink' },
    title: <>Suku Cadang <span className="text-atomic-pink">Engine</span> Berkualitas Tinggi</>,
    description: 'Cylinder block, piston, gasket dan komponen mesin lainnya. Material premium untuk performa motor yang optimal.',
    primaryBtn: { text: 'Explore Engine Parts', className: 'text-break-purple' },
    secondaryBtn: { text: 'All Categories' },
    card: {
      imgBg: 'bg-break-purple-light',
      imgContent: <ProductSvg type="engine" size={180} />,
      title: 'Cylinder Block Assy',
      type: 'Engine & Maintenance',
      price: 'Rp 450.000',
      priceColor: 'text-break-purple',
      btnText: 'Order Now',
      btnBg: 'bg-break-purple',
    },
  },
];

const INTERVAL = 5000;
const PROGRESS_STEP = 50;

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const slidesRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const progressIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const carouselRef = useRef<HTMLElement>(null);

  const resetProgress = useCallback(() => {
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    let elapsed = 0;
    const bar = progressRef.current;
    if (!bar) return;
    bar.style.transition = 'none';
    bar.style.width = '0%';

    progressIntervalRef.current = setInterval(() => {
      elapsed += PROGRESS_STEP;
      const pct = (elapsed / INTERVAL) * 100;
      bar.style.transition = `width ${PROGRESS_STEP}ms linear`;
      bar.style.width = pct + '%';
      if (elapsed >= INTERVAL) {
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
      }
    }, PROGRESS_STEP);
  }, []);

  const goTo = useCallback((index: number) => {
    const len = slides.length;
    const next = ((index % len) + len) % len;
    setCurrent(next);
    if (slidesRef.current) {
      slidesRef.current.style.transform = `translateX(-${next * 100}%)`;
    }
    resetProgress();
  }, [resetProgress]);

  const nextSlide = useCallback(() => goTo(current + 1), [current, goTo]);
  const prevSlide = useCallback(() => goTo(current - 1), [current, goTo]);

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
  }, []);

  const startAutoplay = useCallback(() => {
    stopAutoplay();
    resetProgress();
    autoplayRef.current = setInterval(() => {
      setCurrent((prev) => {
        const next = (prev + 1) % slides.length;
        if (slidesRef.current) {
          slidesRef.current.style.transform = `translateX(-${next * 100}%)`;
        }
        resetProgress();
        return next;
      });
    }, INTERVAL);
  }, [stopAutoplay, resetProgress]);

  useEffect(() => {
    startAutoplay();
    return stopAutoplay;
  }, [startAutoplay, stopAutoplay]);

  // Touch/swipe
  const touchStartX = useRef(0);
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0].screenX;
    stopAutoplay();
  }, [stopAutoplay]);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    const diff = touchStartX.current - e.changedTouches[0].screenX;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextSlide();
      else prevSlide();
    }
    startAutoplay();
  }, [nextSlide, prevSlide, startAutoplay]);

  // Keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { prevSlide(); startAutoplay(); }
      if (e.key === 'ArrowRight') { nextSlide(); startAutoplay(); }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [nextSlide, prevSlide, startAutoplay]);

  return (
    <section
      ref={carouselRef}
      className="pt-[72px] min-h-screen relative overflow-hidden"
      onMouseEnter={() => {
        stopAutoplay();
        if (progressRef.current) progressRef.current.style.transition = 'none';
      }}
      onMouseLeave={startAutoplay}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div
        ref={slidesRef}
        className="flex w-full min-h-screen transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
      >
        {slides.map((slide, i) => (
          <div
            key={i}
            className={`w-full shrink-0 min-h-screen flex items-center justify-center relative ${slide.gradient}`}
          >
            {/* Decorative pattern */}
            <div
              className="absolute -top-[15%] -right-[5%] w-[600px] h-[600px] opacity-10 bg-center bg-contain bg-no-repeat"
              style={{ backgroundImage: "url('/images/pattern.png')" }}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center w-full max-w-[1200px] mx-auto px-12 py-20">
              {/* Content */}
              <div className={`relative z-[2] py-8 transition-all duration-[600ms] delay-300 ${i === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
                <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-[8px] px-5 py-2.5 rounded-full text-white text-[13px] font-semibold mb-8">
                  <span className={`w-2 h-2 rounded-full ${slide.badge.dotColor}`} />
                  {slide.badge.text}
                </div>
                <h1 className="font-heading font-black text-[52px] text-white leading-[1.15] mb-7">
                  {slide.title}
                </h1>
                <p className="text-white/85 text-[17px] leading-[1.8] mb-11 max-w-[500px]">
                  {slide.description}
                </p>
                <div className="flex gap-5 flex-wrap">
                  <a
                    href="#"
                    className={`inline-flex items-center gap-2.5 bg-white px-10 py-[18px] rounded-full no-underline font-heading font-bold text-sm tracking-[0.5px] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)] ${slide.primaryBtn.className || 'text-future-blue'}`}
                  >
                    {slide.primaryBtn.text}
                    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 8h10M9 4l4 4-4 4" /></svg>
                  </a>
                  <a
                    href="#"
                    className="inline-flex items-center gap-2.5 bg-transparent text-white px-10 py-[18px] rounded-full no-underline font-heading font-bold text-sm tracking-[0.5px] uppercase border-2 border-white/40 transition-all duration-300 hover:border-white hover:bg-white/10"
                  >
                    {slide.secondaryBtn.text}
                  </a>
                </div>
              </div>

              {/* Visual */}
              <div className={`relative flex justify-center items-center transition-all duration-[600ms] delay-500 ${i === current ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>
                <div className="bg-white rounded-3xl p-9 shadow-[0_30px_60px_rgba(0,0,0,0.15)] max-w-[440px] w-full">
                  <div className={`w-full h-[280px] ${slide.card.imgBg} rounded-2xl flex items-center justify-center mb-6 overflow-hidden relative`}>
                    {slide.card.imgContent}
                  </div>
                  <h3 className="font-heading font-extrabold text-[22px] mb-2">{slide.card.title}</h3>
                  <div className="text-gray-500 text-sm mb-4">{slide.card.type}</div>
                  <div className="flex items-center justify-between">
                    <span className={`font-heading font-extrabold text-[28px] leading-none ${slide.card.priceColor}`}>
                      {slide.card.price}
                    </span>
                    <a
                      href="#"
                      className={`inline-flex items-center gap-2 ${slide.card.btnBg} text-white px-6 py-3 rounded-full no-underline font-heading font-bold text-xs tracking-[1px] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg`}
                    >
                      {slide.card.btnText}
                      <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <circle cx="7" cy="7" r="5.5" />
                        <path d="M7 5v4M5 7h4" />
                      </svg>
                    </a>
                  </div>
                </div>
                {slide.floatingBadges}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Arrows */}
      <button
        onClick={() => { prevSlide(); startAutoplay(); }}
        className="absolute top-1/2 left-6 -translate-y-1/2 z-10 w-[52px] h-[52px] rounded-full bg-white/15 backdrop-blur-[8px] border border-white/25 text-white flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-white/30 hover:scale-105"
        aria-label="Previous slide"
      >
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M13 4l-6 6 6 6" /></svg>
      </button>
      <button
        onClick={() => { nextSlide(); startAutoplay(); }}
        className="absolute top-1/2 right-6 -translate-y-1/2 z-10 w-[52px] h-[52px] rounded-full bg-white/15 backdrop-blur-[8px] border border-white/25 text-white flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-white/30 hover:scale-105"
        aria-label="Next slide"
      >
        <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 4l6 6-6 6" /></svg>
      </button>

      {/* Dots */}
      <div className="absolute bottom-9 left-1/2 -translate-x-1/2 z-10 flex gap-2.5 px-4 py-2 bg-black/15 backdrop-blur-[8px] rounded-full">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => { goTo(i); startAutoplay(); }}
            className={`h-2.5 rounded-full border-none cursor-pointer transition-all duration-[400ms] ${
              i === current ? 'w-8 bg-white rounded-[5px]' : 'w-2.5 bg-white/35'
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div ref={progressRef} className="absolute bottom-0 left-0 h-[3px] bg-white/50 z-10" style={{ width: '0%' }} />
    </section>
  );
}
