const variantClasses = {
  text: 'rounded h-4',
  circular: 'rounded-full',
  rectangular: 'rounded-lg',
};

export default function Skeleton({ className = '', variant = 'text', width, height }) {
  return (
    <div
      className={`animate-pulse bg-surface-tertiary ${variantClasses[variant]} ${className}`}
      style={{ width, height }}
    />
  );
}
