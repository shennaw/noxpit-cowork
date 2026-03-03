import Container from '@/components/layout/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { features } from '@/lib/data';

export default function FeaturesSection() {
  return (
    <section className="py-[100px] bg-gray-100">
      <Container>
        <SectionHeader
          label="Why Choose Us"
          title='Mengapa Memilih <span class="text-future-blue">NOXPIT</span>?'
          subtitle="Kami berkomitmen memberikan pengalaman terbaik dalam belanja suku cadang motor."
          center
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-[20px] p-9 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.06)]"
            >
              <div className={`w-14 h-14 rounded-[14px] flex items-center justify-center text-2xl mb-5 ${feature.iconBg} ${feature.iconColor}`}>
                {feature.icon}
              </div>
              <h4 className="font-heading font-bold text-lg mb-2.5">{feature.title}</h4>
              <p className="text-gray-500 text-sm leading-[1.7]">{feature.description}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
