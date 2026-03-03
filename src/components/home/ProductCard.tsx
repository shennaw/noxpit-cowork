import Link from 'next/link';
import type { Product } from '@/types';
import Rating from '@/components/ui/Rating';
import ProductSvg from '@/components/ui/ProductSvg';

const tagColors = {
  new: 'bg-future-blue text-white',
  sale: 'bg-atomic-pink text-white',
  best: 'bg-break-purple text-white',
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="bg-white border border-gray-200 rounded-[20px] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(0,0,0,0.08)] block no-underline text-inherit"
    >
      <div className={`h-[220px] ${product.imgBg} flex items-center justify-center relative`}>
        {product.tag && (
          <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-[0.5px] ${tagColors[product.tag.type]}`}>
            {product.tag.text}
          </span>
        )}
        <ProductSvg type={product.imgSvg} />
      </div>
      <div className="p-5">
        <div className="text-[11px] font-bold uppercase tracking-[1px] text-future-blue mb-1.5">
          {product.brand}
        </div>
        <Rating rating={product.rating} count={product.ratingCount} />
        <h4 className="font-heading font-bold text-base mb-1 leading-[1.3]">{product.name}</h4>
        {product.compat && <p className="text-gray-500 text-[13px] mb-3">{product.compat}</p>}
        <div className="flex justify-between items-center">
          <span className="font-heading font-extrabold text-lg text-future-blue">
            {product.price}
            {product.originalPrice && (
              <span className="text-[13px] text-gray-500 line-through font-normal ml-1.5">
                {product.originalPrice}
              </span>
            )}
          </span>
          <button className="w-10 h-10 rounded-full bg-future-blue-light text-future-blue flex items-center justify-center border-none cursor-pointer transition-all hover:bg-future-blue hover:text-white">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 3v10M3 8h10" />
            </svg>
          </button>
        </div>
      </div>
    </Link>
  );
}
