import React from 'react';
import { AlertTriangle, CheckCircle2, X } from 'lucide-react';

interface ConfirmActionModalProps {
  open: boolean;
  tone: 'emerald' | 'rose';
  title: string;
  description: string;
  itemLabel?: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmActionModal({
  open,
  tone,
  title,
  description,
  itemLabel,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  onConfirm,
  onCancel,
}: ConfirmActionModalProps) {
  if (!open) return null;

  const isDelete = tone === 'rose';

  return (
    <div
      className="fixed inset-0 z-[10050] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-white/15 bg-[#0b0b12] p-6 shadow-2xl text-white">
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close confirmation dialog"
          className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X size={16} />
        </button>

        <div className="flex items-start gap-3 mb-4">
          <div
            className={`p-2.5 rounded-xl border shrink-0 ${
              isDelete
                ? 'bg-rose-500/15 border-rose-500/35 text-rose-400'
                : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
            }`}
          >
            {isDelete ? <AlertTriangle size={20} /> : <CheckCircle2 size={20} />}
          </div>
          <div className="pr-6">
            <h3 id="confirm-modal-title" className="text-base font-bold text-white leading-snug">
              {title}
            </h3>
            <p className="text-xs text-zinc-400 mt-1 leading-relaxed">{description}</p>
            {itemLabel && (
              <div className="mt-2.5 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 font-mono text-xs text-zinc-200 break-words">
                {itemLabel}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono uppercase tracking-wider text-zinc-300 transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`px-4 py-2 rounded-xl text-xs font-mono uppercase font-bold tracking-wider text-white transition-colors cursor-pointer ${
              isDelete
                ? 'bg-rose-600 hover:bg-rose-500'
                : 'bg-emerald-600 hover:bg-emerald-500'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}
