'use client';

import { useState } from 'react';

export default function QuantitySelector() {
  const [qty, setQty] = useState(1);

  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="font-semibold text-sm">Quantity</span>
      <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
        <button
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          className="w-11 h-11 flex items-center justify-center border-none bg-gray-100 cursor-pointer text-lg text-gray-700 hover:bg-gray-200"
        >
          -
        </button>
        <span className="w-14 text-center font-bold text-base">{qty}</span>
        <button
          onClick={() => setQty((q) => q + 1)}
          className="w-11 h-11 flex items-center justify-center border-none bg-gray-100 cursor-pointer text-lg text-gray-700 hover:bg-gray-200"
        >
          +
        </button>
      </div>
    </div>
  );
}
