import Container from '@/components/layout/Container';
import ProductCard from './ProductCard';
import { bestSellers } from '@/lib/data';

export default function BestSellersSection() {
  return (
    <section className="py-[100px] pt-0">
      <Container>
        <div className="flex justify-between items-end mb-10">
          <div>
            <div className="section-label">Best Sellers</div>
            <h2 className="section-title">Our Best Sellers</h2>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2.5 bg-transparent text-future-blue px-8 py-3.5 rounded-full no-underline font-heading font-bold text-sm tracking-[0.5px] uppercase border-2 border-future-blue transition-all duration-300 hover:bg-future-blue hover:text-white"
          >
            View All
          </a>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {bestSellers.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </Container>
    </section>
  );
}
