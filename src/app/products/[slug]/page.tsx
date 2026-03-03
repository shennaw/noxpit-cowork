import { notFound } from 'next/navigation';
import Container from '@/components/layout/Container';
import Breadcrumb from '@/components/product/Breadcrumb';
import ProductGallery from '@/components/product/ProductGallery';
import QuantitySelector from '@/components/product/QuantitySelector';
import ProductCard from '@/components/home/ProductCard';
import { bestSellers, relatedProducts } from '@/lib/data';

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = bestSellers.find((p) => p.slug === slug);

  if (!product) notFound();

  return (
    <>
      <section className="pt-[120px] pb-20">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Products', href: '#' },
              { label: product.specs?.find((s) => s.label === 'Category')?.value || 'Products', href: '#' },
              { label: product.name },
            ]}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px]">
            <ProductGallery svgType={product.imgSvg === 'gear' ? 'gear-detail' : product.imgSvg} />

            <div>
              <div className="flex gap-2 mb-4">
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase bg-green-light text-[#2e7d32]">
                  In Stock
                </span>
                <span className="px-3 py-1 rounded-full text-[11px] font-bold uppercase bg-future-blue-light text-future-blue">
                  Original NOXPIT
                </span>
              </div>

              <h1 className="font-heading font-black text-[32px] mb-2">{product.name}</h1>
              <p className="text-gray-500 text-[13px] mb-5">SKU: {product.sku || 'N/A'}</p>
              <div className="font-heading font-black text-4xl text-future-blue mb-6">{product.price}</div>

              {product.description && (
                <div className="text-gray-700 text-[15px] leading-[1.8] mb-8 pb-8 border-b border-gray-200">
                  {product.description}
                </div>
              )}

              {product.specs && (
                <div className="mb-8">
                  {product.specs.map((spec) => (
                    <div key={spec.label} className="flex justify-between py-3 border-b border-gray-100 text-sm">
                      <span className="text-gray-500">{spec.label}</span>
                      <span className="font-semibold">{spec.value}</span>
                    </div>
                  ))}
                </div>
              )}

              <QuantitySelector />

              <div className="flex gap-3">
                <a
                  href="#"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 bg-future-blue text-white px-8 py-3.5 rounded-full no-underline font-heading font-bold text-sm tracking-[0.5px] uppercase transition-all duration-300 hover:bg-future-blue-dark hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,145,208,0.3)]"
                >
                  <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M6 6h12l-1.5 9H7.5L6 6z" />
                  </svg>
                  Add to Cart
                </a>
                <a
                  href="#"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 bg-transparent text-future-blue px-8 py-3.5 rounded-full no-underline font-heading font-bold text-sm tracking-[0.5px] uppercase border-2 border-future-blue transition-all duration-300 hover:bg-future-blue hover:text-white"
                >
                  Buy Now
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Related Products */}
      <section className="py-[100px] pt-[60px] bg-gray-100">
        <Container>
          <div className="section-label">You May Also Like</div>
          <h2 className="section-title text-[28px]">Related Products</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">
            {relatedProducts.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
