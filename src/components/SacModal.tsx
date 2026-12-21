import React, { useEffect, useState } from 'react';
import { X, Headphones, Phone, Mail, MessageCircle, Check } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface SacModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SacModal: React.FC<SacModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [subject, setSubject] = useState('Dúvida sobre pedido');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Preciso falar com o SAC da Distribuidora Imperial.'
  )}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim() || !message.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('imperial_admin_sac_messages') || '[]');
      localStorage.setItem(
        'imperial_admin_sac_messages',
        JSON.stringify([
          {
            id: `SAC-${Date.now().toString().slice(-6)}`,
            name: name.trim(),
            contact: contact.trim(),
            subject,
            message: message.trim(),
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ])
      );
    } catch {
      // ignore
    }
    setSent(true);
    setName('');
    setContact('');
    setMessage('');
  };

  return (
    <div
      className="fixed inset-0 z-[98] flex items-center justify-center bg-[#061226]/80 backdrop-blur-md animate-modal-backdrop sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="SAC - Serviço de Atendimento ao Cliente"
    >
      {/* Ocupa 100% da tela no mobile (h-full w-full) e modal centralizado no desktop */}
      <div
        className="flex h-full w-full flex-col overflow-y-auto bg-white shadow-2xl animate-modal-content sm:h-auto sm:max-h-[90vh] sm:max-w-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho SAC */}
        <div className="flex items-center justify-between bg-[#061226] px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <Headphones className="h-6 w-6 text-[#E61E43]" />
            <div>
              <h2 className="font-display text-lg font-black uppercase tracking-wider">
                SAC — Atendimento ao Cliente
              </h2>
              <p className="text-[11px] text-blue-200/80">Distribuidora Imperial</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar SAC"
            className="flex h-9 w-9 cursor-pointer items-center justify-center border border-white/20 bg-white/10 text-white transition hover:bg-[#E61E43]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo */}
        <div className="flex-1 space-y-6 p-6">
          {/* Canais Diretos */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href="tel:+552730000000"
              className="flex items-center gap-3 border border-slate-200 p-3.5 transition hover:border-[#0B1E3D]"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#E61E43]" />
              <div>
                <p className="text-[10px] font-bold uppercase text-slate-400">Telefone Fixo</p>
                <p className="text-xs font-extrabold text-[#0B1E3D]">(27) 3000-0000</p>
              </div>
            </a>

            <a
              href="mailto:contato@distribuidoraimperial.com.br"
              className="flex items-center gap-3 border border-slate-200 p-3.5 transition hover:border-[#0B1E3D]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#0B1E3D]" />
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase text-slate-400">E-mail</p>
                <p className="truncate text-xs font-extrabold text-[#0B1E3D]">
                  contato@distribuidoraimperial.com.br
                </p>
              </div>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-emerald-600 p-3.5 text-white transition hover:bg-emerald-700"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <div>
                <p className="text-[10px] font-bold uppercase text-emerald-100">WhatsApp</p>
                <p className="text-xs font-extrabold">Falar agora</p>
              </div>
            </a>
          </div>

          {/* Formulário de Mensagem para o SAC */}
          {sent ? (
            <div className="border border-emerald-200 bg-emerald-50 p-6 text-center">
              <Check className="mx-auto h-8 w-8 text-emerald-600" />
              <h3 className="mt-2 font-display text-lg font-extrabold text-[#0B1E3D]">
                Mensagem enviada ao SAC
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                Recebemos sua solicitação e nossa equipe retornará o mais breve possível.
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="mt-4 cursor-pointer bg-[#0B1E3D] px-5 py-2.5 text-xs font-bold uppercase text-white"
              >
                Enviar nova mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 border-t border-slate-200 pt-5">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0B1E3D]">
                Envie sua mensagem
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome *"
                  className="w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
                <input
                  required
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="E-mail ou telefone *"
                  className="w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>

              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              >
                <option value="Dúvida sobre pedido">Dúvida sobre pedido</option>
                <option value="Entrega / Prazo">Entrega / Prazo</option>
                <option value="Troca ou devolução">Troca ou devolução</option>
                <option value="Imperial Recorrente">Imperial Recorrente</option>
                <option value="Elogio ou sugestão">Elogio ou sugestão</option>
              </select>

              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Descreva como podemos ajudar *"
                className="w-full border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              />

              <button
                type="submit"
                className="w-full cursor-pointer bg-[#E61E43] py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#C81235]"
              >
                Enviar para o SAC
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
