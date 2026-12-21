import React, { useState } from 'react';
import {
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Percent,
  ShoppingBasket,
  Truck,
  FileText,
  Star,
  Mail,
  MessageCircle,
  Check,
} from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { AnimatedDivider } from './AnimatedDivider';

interface RecurrentPageProps {
  onBackHome: () => void;
  onStartShopping: () => void;
}

const STEPS = [
  {
    number: '1',
    title: 'Monte seu carrinho',
    description: 'Escolha os produtos que não podem faltar na sua rotina.',
  },
  {
    number: '2',
    title: 'Ative o modo recorrente',
    description: 'No carrinho ou no atendimento, ative a programação para entregas contínuas.',
  },
  {
    number: '3',
    title: 'Defina suas preferências',
    description: 'Escolha a frequência, o dia da semana e visualize as próximas entregas.',
  },
  {
    number: '4',
    title: 'Tenha seu estoque garantido!',
    description: 'Programe-se para receber nas datas previstas. Revise seu pedido sempre que precisar.',
  },
];

const ADVANTAGES = [
  {
    icon: Percent,
    title: 'Desconto',
    description: 'Frete grátis a partir da segunda entrega em pedidos recorrentes acima de R$ 100,00.',
  },
  {
    icon: ShoppingBasket,
    title: 'Facilidade',
    description: 'Sem taxas adicionais. Comece quando quiser e personalize seus itens a qualquer momento.',
  },
  {
    icon: Truck,
    title: 'Conveniência',
    description: 'Entregas automáticas na frequência ideal para sua casa, bar ou empresa.',
  },
  {
    icon: FileText,
    title: 'Comunicação',
    description: 'Sem pegadinhas! Avisamos com antecedência antes de cada envio programado.',
  },
];

const FAQ_ITEMS = [
  {
    q: 'O que é o Imperial Recorrente?',
    a: 'É o serviço de compra programada da Distribuidora Imperial para você receber suas bebidas favoritas automaticamente, na frequência que escolher, sem precisar refazer o pedido toda semana.',
  },
  {
    q: 'Como funciona?',
    a: 'Você escolhe os produtos desejados, define a periodicidade (semanal, quinzenal ou mensal) e o melhor dia da semana. Antes de cada envio, enviamos um aviso para você confirmar ou ajustar o pedido.',
  },
  {
    q: 'Quais são os benefícios do Imperial Recorrente?',
    a: 'Além da praticidade de nunca ficar sem suas bebidas, você garante frete grátis a partir da segunda entrega em pedidos acima de R$ 100,00, prioridade na separação e total flexibilidade sem fidelidade.',
  },
  {
    q: 'Como faço para aderir?',
    a: 'Basta montar seu carrinho no Catálogo de Bebidas ou acionar nossa equipe pelo WhatsApp informando os produtos e a frequência desejada.',
  },
  {
    q: 'Quais são as opções de pagamento para o Imperial Recorrente?',
    a: 'Você pode realizar o pagamento de cada entrega programada via PIX ou combinar o faturamento recorrente com nossa equipe comercial.',
  },
  {
    q: 'Quando serei cobrado?',
    a: 'Você paga somente quando cada entrega programada for confirmada e liberada para separação. Não há taxa de adesão ou mensalidade.',
  },
  {
    q: 'Posso pular uma entrega?',
    a: 'Sim! Antes de cada ciclo, você pode pular a próxima entrega ou alterar a data sem nenhum custo.',
  },
  {
    q: 'Como faço para alterar ou cancelar?',
    a: 'Você pode alterar itens, mudar a frequência ou cancelar sua recorrência a qualquer momento, sem multas ou burocracia, diretamente na sua conta ou pelo WhatsApp.',
  },
  {
    q: 'Como faço para entrar em contato em caso de dúvidas ou problemas?',
    a: 'Nossa equipe está disponível pelo botão flutuante de WhatsApp, e-mail ou telefone fixo na seção de Contato.',
  },
];

const TESTIMONIALS = [
  {
    text: 'Muito prático programar as entregas do mês. Nunca mais faltou cerveja gelada nos finais de semana em casa.',
    name: 'Daiane S.',
    since: 'Cliente desde 2023',
  },
  {
    text: 'Entrega super rápida e pontual. Facilitou muito a reposição semanal das bebidas aqui do meu espaço.',
    name: 'Marcelo D.',
    since: 'Cliente desde 2024',
  },
  {
    text: 'Serviço simples, rápido e eficiente. Consigo ajustar os itens antes da entrega sem nenhuma dor de cabeça.',
    name: 'Heloisa B.',
    since: 'Cliente desde 2022',
  },
];

export const RecurrentPage: React.FC<RecurrentPageProps> = ({
  onBackHome,
  onStartShopping,
}) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [emailSaved, setEmailSaved] = useState(false);

  const whatsappOffersUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Gostaria de receber ofertas e conhecer o Imperial Recorrente.'
  )}`;

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('imperial_newsletter_emails') || '[]');
      localStorage.setItem(
        'imperial_newsletter_emails',
        JSON.stringify([...existing, { email: newsletterEmail.trim(), date: new Date().toISOString() }])
      );
    } catch {
      // ignore
    }
    setEmailSaved(true);
    setNewsletterEmail('');
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E3D] transition hover:text-[#E61E43]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </button>

        {/* Banner Hero Imperial Recorrente */}
        <section className="relative overflow-hidden bg-[#0B1E3D] text-white shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="relative z-10 flex flex-col justify-center px-6 py-12 sm:px-12 md:col-span-7">
              <h1 className="font-display text-3xl font-black tracking-tight sm:text-5xl">
                Imperial <span className="text-[#E61E43]">Recorrente</span>
              </h1>
              <p className="mt-3 text-sm font-medium text-blue-100/90 sm:text-base">
                Nosso serviço de compra programada
              </p>
              <div className="mt-7">
                <button
                  type="button"
                  onClick={onStartShopping}
                  className="cursor-pointer bg-[#E61E43] px-7 py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#C81235]"
                >
                  Montar meu carrinho recorrente
                </button>
              </div>
            </div>

            <div className="relative min-h-[210px] border-t-4 border-[#E61E43] md:col-span-5 md:border-l-4 md:border-t-0">
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1000&q=80"
                alt="Entrega programada Imperial Recorrente"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0B1E3D]/25" />
            </div>
          </div>
        </section>

        {/* 4 Passos */}
        <section className="py-14">
          <h2 className="text-center font-display text-2xl font-black tracking-tight text-[#0B1E3D] sm:text-3xl">
            Veja como é simples programar sua compra recorrente!
          </h2>

          <div className="mt-8 border border-slate-200 bg-white p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
              {STEPS.map((step, idx) => (
                <div key={step.number} className="relative flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center bg-[#0B1E3D] font-display text-xl font-black text-white">
                    {step.number}
                  </div>
                  {idx < STEPS.length - 1 && (
                    <ChevronRight className="hidden md:block absolute -right-5 top-4 h-6 w-6 text-slate-300" />
                  )}
                  <h3 className="mt-4 font-display text-base font-extrabold text-[#0B1E3D]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AnimatedDivider dividerStyle="liquid" />

        {/* Banner Vermelho Frete Grátis na Recorrência */}
        <section className="my-10 overflow-hidden bg-[#E61E43] text-white shadow-md">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="h-44 md:col-span-4 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&w=900&q=80"
                alt="Bebidas geladas na recorrência"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-6 py-8 sm:px-10 md:col-span-8">
              <h2 className="font-display text-2xl font-black leading-snug sm:text-3xl">
                Aproveite o{' '}
                <span className="bg-[#0B1E3D] px-2.5 py-0.5 text-white">frete grátis*</span> e
                adicione mais produtos na sua recorrência
              </h2>
              <p className="mt-3 text-xs font-medium text-rose-100">
                *A partir da segunda entrega em pedidos acima de R$ 100,00
              </p>
            </div>
          </div>
        </section>

        {/* Vantagens */}
        <section className="py-12">
          <h2 className="text-center font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D] sm:text-3xl">
            Vantagens
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {ADVANTAGES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-center text-center">
                  <Icon className="h-11 w-11 text-[#E61E43]" strokeWidth={1.6} />
                  <div className="mt-4 h-[2px] w-full bg-[#0B1E3D]" />
                  <h3 className="mt-4 font-display text-lg font-extrabold text-[#0B1E3D]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{item.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <AnimatedDivider dividerStyle="drink" />

        {/* FAQ — Ficou com alguma dúvida? */}
        <section className="py-12">
          <h2 className="text-center font-display text-2xl font-black tracking-tight text-[#0B1E3D] sm:text-3xl">
            Ficou com alguma dúvida?
          </h2>

          <div className="mx-auto mt-8 max-w-4xl border border-slate-200 divide-y divide-slate-200 bg-white">
            {FAQ_ITEMS.map((faq, idx) => {
              const open = openFaqIndex === idx;
              return (
                <div key={faq.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(open ? null : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
                  >
                    <span className="font-display text-sm font-bold text-[#0B1E3D] sm:text-base">
                      {faq.q}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#E61E43] transition-transform ${
                        open ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {open && (
                    <div className="border-t border-slate-100 bg-slate-50/70 px-5 py-4 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <AnimatedDivider dividerStyle="liquid" />

        {/* O que os clientes dizem */}
        <section className="py-12">
          <h2 className="font-display text-2xl font-black tracking-tight text-[#0B1E3D] sm:text-3xl">
            O que os clientes dizem
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.name}
                className="flex flex-col justify-between border border-slate-200 bg-white p-6"
              >
                <div>
                  <div className="flex items-center gap-1 text-[#E61E43]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">{t.text}</p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-extrabold text-[#0B1E3D]">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.since}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Faixa Vermelha: Receba nossas ofertas onde preferir */}
      <section className="mt-6 bg-[#E61E43] py-12 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-black tracking-tight sm:text-3xl">
            Receba nossas ofertas onde preferir
          </h2>
          <p className="mt-2 text-sm text-rose-100">
            No seu e-mail ou no WhatsApp. Você escolhe.
          </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setShowEmailForm((v) => !v);
                setEmailSaved(false);
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#0B1E3D] px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#061226] sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Cadastrar e-mail
            </button>

            <a
              href={whatsappOffersUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#0B1E3D] px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#061226] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Cadastrar WhatsApp
            </a>
          </div>

          {showEmailForm && (
            <form
              onSubmit={handleSaveEmail}
              className="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row"
            >
              <input
                required
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Digite seu melhor e-mail"
                className="flex-1 bg-white px-4 py-3 text-sm text-[#0B1E3D] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer bg-[#061226] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#0B1E3D]"
              >
                Salvar
              </button>
            </form>
          )}

          {emailSaved && (
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white">
              <Check className="h-4 w-4" />
              E-mail cadastrado com sucesso!
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
