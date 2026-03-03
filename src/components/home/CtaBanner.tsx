import Container from '@/components/layout/Container';

export default function CtaBanner() {
  return (
    <section className="py-0 pb-20">
      <Container>
        <div className="bg-gradient-to-br from-future-blue to-[#00b4d8] rounded-[28px] px-16 py-16 flex items-center justify-between relative overflow-hidden my-20">
          {/* Decorative pattern */}
          <div
            className="absolute -top-[40%] -right-[8%] w-[400px] h-[400px] opacity-[0.08] bg-center bg-contain bg-no-repeat"
            style={{ backgroundImage: "url('/images/pattern.png')" }}
          />
          <div className="relative z-[2]">
            <h2 className="font-heading font-black text-4xl text-white mb-3">
              Siap Upgrade Motor Anda?
            </h2>
            <p className="text-white/80 text-base max-w-[480px]">
              Dapatkan diskon 20% untuk pembelian pertama Anda. Gunakan kode NOXPIT20 saat checkout.
            </p>
          </div>
          <div className="flex gap-4 relative z-[2]">
            <a
              href="#"
              className="inline-flex items-center gap-2.5 bg-white text-future-blue px-10 py-[18px] rounded-full no-underline font-heading font-bold text-sm tracking-[0.5px] uppercase transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.15)]"
            >
              Shop Now
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
