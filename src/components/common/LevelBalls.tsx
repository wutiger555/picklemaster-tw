/** 難度用球數表示：黃球越多越難 */
const LevelBalls = ({ value, max = 5, className = '' }: { value: number; max?: number; className?: string }) => (
  <span role="img" aria-label={`難度 ${value}，滿分 ${max}`} className={`inline-flex gap-1 ${className}`}>
    {Array.from({ length: max }, (_, i) => (
      <span key={i} className={`h-3.5 w-3.5 rounded-full border-2 border-ink ${i < value ? 'bg-ball' : 'bg-transparent opacity-30'}`} />
    ))}
  </span>
);

export default LevelBalls;
