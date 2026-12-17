import { useState } from "react";
import { MessageCircle, X } from "lucide-react";

interface WhatsAppButtonProps {
  phone: string;
  companyName: string;
}

export default function WhatsAppButton({
  phone,
  companyName,
}: WhatsAppButtonProps) {
  const [open, setOpen] = useState(false);

  const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent("Hi")}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2.5rem)] max-w-xs overflow-hidden rounded-xl border border-line bg-surface shadow-xl">
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3 text-white">
            <span className="text-sm font-semibold">WhatsApp Chat!</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close WhatsApp popup"
              className="rounded p-0.5 hover:bg-white/15"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-3 p-4 text-sm text-body">
            <p className="rounded-lg bg-canvas p-3">
              Hello, how can {companyName} help you?
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Start Chat</span>
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open WhatsApp chat"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-transform hover:scale-105 hover:bg-emerald-700"
      >
        <MessageCircle className="h-7 w-7" />
      </button>
    </div>
  );
}
