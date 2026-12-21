import React from 'react';
import { MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export const WhatsAppButton: React.FC = () => {
  const url = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    STORE_INFO.whatsappMessage
  )}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fazer pedido pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 rounded-full bg-emerald-500 p-3.5 text-white shadow-2xl shadow-emerald-900/35 transition-all hover:scale-105 hover:bg-emerald-600 sm:px-5 sm:py-3.5"
    >
      <span className="pointer-events-none absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring" />
      <MessageCircle className="relative h-6 w-6 shrink-0" />
      <span className="relative hidden text-xs font-extrabold uppercase tracking-wide sm:inline">
        Pedir no WhatsApp
      </span>
    </a>
  );
};
