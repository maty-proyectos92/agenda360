const sizeClasses = {
  sm: 'h-8 w-8 text-xs',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function Avatar({ name, size = 'md', color }) {
  const style = color ? { backgroundColor: color } : undefined;
  const bgClass = color ? '' : 'bg-primary-600';

  return (
    <div
      className={`${sizeClasses[size]} ${bgClass} rounded-full flex items-center justify-center font-medium text-white shrink-0`}
      style={style}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}
