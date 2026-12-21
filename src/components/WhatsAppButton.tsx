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
      className="fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 bg-emerald-600 p-3.5 text-white shadow-2xl transition hover:bg-emerald-700 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden text-xs font-extrabold uppercase tracking-wider sm:inline">
        WhatsApp
      </span>
    </a>
  );
};
