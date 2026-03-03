import Container from '@/components/layout/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { values } from '@/lib/data';

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-[72px] bg-gradient-to-br from-atomic-pink to-[#e874a8] pb-[100px] relative overflow-hidden">
        <Container className="pt-20 text-center">
          <div className="section-label text-white/70">About Us</div>
          <h1 className="font-heading font-black text-[52px] text-white mb-5">
            About <span className="opacity-70">NOXPIT</span>
          </h1>
          <p className="text-white/85 text-lg max-w-[600px] mx-auto leading-[1.7]">
            Toko online dan offline yang menyediakan berbagai suku cadang motor berkualitas tinggi dengan harga terbaik.
          </p>
        </Container>
      </section>

      {/* Story */}
      <section className="py-[100px]">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-center">
            <div className="bg-gray-100 rounded-3xl h-[400px] flex items-center justify-center overflow-hidden relative">
              <div
                className="w-[200px] h-[200px] opacity-[0.12] bg-center bg-contain bg-no-repeat"
                style={{ backgroundImage: "url('/images/pattern.png')" }}
              />
            </div>
            <div>
              <div className="section-label">Our Story</div>
              <h2 className="font-heading font-black text-[32px] mb-4">
                Membawa Gaya Baru dalam Dunia Otomotif
              </h2>
              <p className="text-gray-700 leading-[1.8] text-[15px] mb-5">
                NOXPIT adalah toko online dan offline yang menyediakan berbagai suku cadang motor berkualitas tinggi dengan harga terbaik. Menawarkan pengalaman yang menarik untuk memilih berbagai jenis suku cadang motor yang beredar di pasaran.
              </p>
              <p className="text-gray-700 leading-[1.8] text-[15px]">
                Mencoba tetap relevan dengan zaman, NOXPIT mencoba membawa gaya baru dalam dunia otomotif saat ini dengan branding modern dan packaging premium.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Values */}
      <section className="py-[100px] pt-[60px] bg-gray-100">
        <Container>
          <SectionHeader label="Our Values" title="What We Stand For" center />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            {values.map((val) => (
              <div key={val.title} className="text-center py-8 px-5">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-[28px] ${val.iconBg}`}>
                  {val.icon}
                </div>
                <h4 className="font-heading font-bold text-base mb-2">{val.title}</h4>
                <p className="text-gray-500 text-sm leading-[1.6]">{val.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
