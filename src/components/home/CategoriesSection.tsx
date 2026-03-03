import Container from '@/components/layout/Container';
import SectionHeader from '@/components/ui/SectionHeader';
import { categories } from '@/lib/data';

export default function CategoriesSection() {
  return (
    <section className="py-[100px]">
      <Container>
        <SectionHeader
          label="Categories"
          title="Browse by Category"
          subtitle="Temukan berbagai kategori suku cadang motor berkualitas tinggi untuk kebutuhan Anda."
          center
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="bg-white border border-gray-200 rounded-[20px] p-8 px-6 text-center transition-all duration-300 cursor-pointer relative overflow-hidden hover:border-future-blue hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,145,208,0.12)]"
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 text-[28px] ${cat.iconBg}`}>
                {cat.icon}
              </div>
              <h4 className="font-heading font-bold text-[15px] mb-1">{cat.name}</h4>
              <p className="text-gray-500 text-[13px]">{cat.description}</p>
              <span className="inline-block bg-gray-100 px-2.5 py-1 rounded-full text-[11px] font-semibold text-gray-500 mt-3">
                {cat.count}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
