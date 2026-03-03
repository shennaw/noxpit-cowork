export default function Rating({ rating, count }: { rating: number; count: number }) {
  if (count === 0) return null;
  return (
    <div className="flex gap-0.5 mb-2">
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`text-[13px] ${i <= rating ? 'text-[#fdd835]' : 'text-gray-300'}`}>
          ★
        </span>
      ))}
      <span className="text-xs text-gray-500 ml-1">({count})</span>
    </div>
  );
}
