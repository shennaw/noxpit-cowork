'use client';

import { useState } from 'react';
import ProductSvg from '@/components/ui/ProductSvg';

export default function ProductGallery({ svgType }: { svgType: string }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const dotCount = 4;

  return (
    <div className="bg-gray-100 rounded-3xl h-[500px] flex items-center justify-center relative">
      <ProductSvg type={svgType} size={200} />
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {Array.from({ length: dotCount }).map((_, i) => (
          <button
            key={i}
            onClick={() => setActiveIdx(i)}
            className={`h-2.5 rounded-full border-none cursor-pointer transition-all duration-300 ${
              i === activeIdx
                ? 'w-7 bg-future-blue rounded-[5px]'
                : 'w-2.5 bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
