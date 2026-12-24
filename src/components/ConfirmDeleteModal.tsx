import { X } from 'lucide-react';
import { useEffect } from 'react';

interface ConfirmDeleteModalProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ConfirmDeleteModal({
  open,
  title,
  description,
  confirmLabel = 'Delete',
  onCancel,
  onConfirm,
}: ConfirmDeleteModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-delete-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-on-surface/50"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="w-full max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg shadow-lg flex flex-col gap-gutter-md">
        <header className="flex items-center justify-between gap-gutter-sm">
          <h3
            id="confirm-delete-title"
            className="font-headline text-headline-sm text-light-on-surface"
          >
            {title}
          </h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </header>

        <p className="font-body text-body-md text-light-on-surface-variant">
          {description}
        </p>

        <footer className="flex items-center justify-end gap-gutter-sm pt-gutter-xs">
          <button
            type="button"
            onClick={onCancel}
            className="px-gutter-md py-2 rounded-lg bg-light-surface-container-lowest text-light-primary border border-light-outline-variant font-body text-label-lg hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-150"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-gutter-lg py-2 rounded-lg bg-light-error text-light-on-error font-body text-label-lg hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-error transition-opacity duration-150"
          >
            {confirmLabel}
          </button>
        </footer>
      </div>
    </div>
  );
}
