export default function EmptyState({ icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && (
        <div className="text-text-tertiary mb-4">{icon}</div>
      )}
      {title && (
        <h3 className="text-base font-semibold text-text-primary mb-1">{title}</h3>
      )}
      {description && (
        <p className="text-sm text-text-secondary max-w-sm mb-4">{description}</p>
      )}
      {action && <div>{action}</div>}
    </div>
  );
}
