import { useEffect, useState } from 'react';
import { HiXMark, HiCheckCircle, HiExclamationTriangle, HiExclamationCircle, HiInformationCircle } from 'react-icons/hi2';

const typeConfig = {
  success: { icon: HiCheckCircle, color: 'text-success' },
  error: { icon: HiExclamationCircle, color: 'text-error' },
  warning: { icon: HiExclamationTriangle, color: 'text-warning' },
  info: { icon: HiInformationCircle, color: 'text-info' },
};

export default function Toast({ toast, onDismiss }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setVisible(true));
  }, []);

  function handleDismiss() {
    setVisible(false);
    setTimeout(() => onDismiss(toast.id), 200);
  }

  const config = typeConfig[toast.type] || typeConfig.info;
  const Icon = config.icon;

  return (
    <div
      className={`pointer-events-auto flex items-center gap-3 rounded-lg border border-border bg-surface px-4 py-3 shadow-lg transition-all duration-200 ${visible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}`}
    >
      <Icon className={`h-5 w-5 shrink-0 ${config.color}`} />
      <p className="text-sm text-text-primary flex-1">{toast.message}</p>
      <button
        onClick={handleDismiss}
        className="shrink-0 text-text-tertiary hover:text-text-primary transition-colors"
      >
        <HiXMark className="h-4 w-4" />
      </button>
    </div>
  );
}
