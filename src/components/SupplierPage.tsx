import React, { useState } from 'react';
import { ArrowLeft, MessageCircle, Check } from 'lucide-react';
import type { SupplierLead } from '../types';
import { STORE_INFO } from '../data/catalog';
import { AnimatedDivider } from './AnimatedDivider';

interface SupplierPageProps {
  onSaveLead: (lead: SupplierLead) => void;
  onBackHome: () => void;
}

const DRINK_TYPE_OPTIONS = [
  'Cervejas',
  'Destilados (Vodka, Whisky, Gin)',
  'Vinhos e Espumantes',
  'Refrigerantes e Energéticos',
  'Sucos e Águas',
  'Combos e Gelo',
];

const COMPANY_SIZE_OPTIONS = [
  'MEI / Pequeno porte',
  'Médio porte',
  'Grande porte / Rede',
  'Eventos / Produtora',
];

export const SupplierPage: React.FC<SupplierPageProps> = ({ onSaveLead, onBackHome }) => {
  const [personName, setPersonName] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [companyLocation, setCompanyLocation] = useState('');
  const [companySize, setCompanySize] = useState(COMPANY_SIZE_OPTIONS[0]);
  const [drinkTypes, setDrinkTypes] = useState<string[]>(['Cervejas']);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedLead, setSubmittedLead] = useState<SupplierLead | null>(null);

  const toggleDrinkType = (item: string) => {
    setDrinkTypes((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item]
    );
  };

  const buildWhatsAppUrl = (lead: SupplierLead) => {
    const msg = `Olá! Gostaria de solicitar a Distribuidora Imperial como fornecedora da minha empresa:\n\nResponsável: ${lead.personName}\nEmpresa: ${lead.companyName}\nLocalização: ${lead.companyLocation}\nTamanho da empresa: ${lead.companySize}\nTipos de bebidas: ${lead.drinkTypes.join(', ')}${lead.notes ? `\nObservações: ${lead.notes}` : ''}`;
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!personName.trim() || !companyName.trim() || !companyLocation.trim()) {
      setError('Preencha todos os campos obrigatórios.');
      return;
    }
    if (drinkTypes.length === 0) {
      setError('Selecione pelo menos um tipo de bebida.');
      return;
    }

    const lead: SupplierLead = {
      id: `FORN-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      personName: personName.trim(),
      companyName: companyName.trim(),
      companyLocation: companyLocation.trim(),
      companySize,
      drinkTypes,
      notes: notes.trim() || undefined,
    };

    onSaveLead(lead);
    setSubmittedLead(lead);

    // Direciona ao WhatsApp com os dados preenchidos
    window.open(buildWhatsAppUrl(lead), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="min-h-[80vh] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E3D] transition hover:text-[#E61E43]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </button>

        <div className="text-center">
          <h1 className="font-display text-3xl font-black uppercase tracking-tight text-[#0B1E3D]">
            Questionário para Fornecimento
          </h1>
          <div className="mx-auto mt-4 max-w-xs">
            <AnimatedDivider compact />
          </div>
        </div>

        {submittedLead ? (
          <div className="mt-10 border border-slate-200 bg-white p-8 text-center shadow-sm">
            <div className="mx-auto flex h-12 w-12 items-center justify-center bg-emerald-600 text-white">
              <Check className="h-6 w-6" />
            </div>
            <h2 className="mt-4 font-display text-2xl font-black uppercase text-[#0B1E3D]">
              Questionário Registrado
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Suas informações foram salvas para nossa equipe comercial (protocolo{' '}
              <strong>{submittedLead.id}</strong>) e o WhatsApp foi aberto para dar sequência ao
              atendimento.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(submittedLead)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-emerald-600 px-6 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                Abrir WhatsApp novamente
              </a>
              <button
                type="button"
                onClick={onBackHome}
                className="cursor-pointer border border-slate-300 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#0B1E3D] hover:bg-slate-50"
              >
                Voltar à Loja
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-10 space-y-5 border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                  Nome da pessoa *
                </label>
                <input
                  required
                  type="text"
                  value={personName}
                  onChange={(e) => setPersonName(e.target.value)}
                  placeholder="Seu nome completo"
                  className="w-full border border-slate-300 px-3.5 py-3 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                  Nome da empresa *
                </label>
                <input
                  required
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Razão social ou nome fantasia"
                  className="w-full border border-slate-300 px-3.5 py-3 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                Localização da empresa *
              </label>
              <input
                required
                type="text"
                value={companyLocation}
                onChange={(e) => setCompanyLocation(e.target.value)}
                placeholder="Rua, bairro, cidade e estado"
                className="w-full border border-slate-300 px-3.5 py-3 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                Tamanho da empresa *
              </label>
              <select
                value={companySize}
                onChange={(e) => setCompanySize(e.target.value)}
                className="w-full border border-slate-300 bg-white px-3.5 py-3 text-sm font-semibold text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              >
                {COMPANY_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                Tipo de bebidas que deseja *
              </span>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {DRINK_TYPE_OPTIONS.map((item) => {
                  const selected = drinkTypes.includes(item);
                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => toggleDrinkType(item)}
                      className={`flex cursor-pointer items-center justify-between border px-3.5 py-3 text-left text-xs font-bold transition ${
                        selected
                          ? 'border-[#0B1E3D] bg-[#0B1E3D] text-white'
                          : 'border-slate-300 bg-white text-[#0B1E3D] hover:border-[#0B1E3D]'
                      }`}
                    >
                      <span>{item}</span>
                      {selected && <Check className="h-4 w-4 text-[#E61E43]" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                Observações (opcional)
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Frequência de entrega ou volume estimado..."
                className="w-full border border-slate-300 px-3.5 py-3 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              />
            </div>

            {error && <p className="bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-[#E61E43]">{error}</p>}

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 bg-[#E61E43] px-6 py-4 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#C81235]"
            >
              <MessageCircle className="h-4 w-4" />
              Enviar Questionário e Ir para o WhatsApp
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
