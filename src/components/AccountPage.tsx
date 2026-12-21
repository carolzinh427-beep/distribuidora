import React, { useState } from 'react';
import { ArrowLeft, LogOut, RotateCcw, ShoppingBag, User } from 'lucide-react';
import type { OrderRecord, UserAccount } from '../types';
import { formatCpf, formatCurrency, formatPhone } from '../utils/format';
import { AnimatedDivider } from './AnimatedDivider';

interface AccountPageProps {
  currentUser: UserAccount | null;
  onLogin: (email: string, password: string) => { ok: boolean; message: string };
  onRegister: (data: {
    fullName: string;
    email: string;
    cpf: string;
    phone: string;
    password: string;
  }) => { ok: boolean; message: string };
  onLogout: () => void;
  onBuyAgain: (order: OrderRecord) => void;
  onBackHome: () => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({
  currentUser,
  onLogin,
  onRegister,
  onLogout,
  onBuyAgain,
  onBackHome,
}) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (mode === 'login') {
      const res = onLogin(email, password);
      setFeedback(res);
    } else {
      if (fullName.trim().split(' ').length < 2) {
        setFeedback({ ok: false, message: 'Informe seu nome completo.' });
        return;
      }
      if (password.length < 4) {
        setFeedback({ ok: false, message: 'A senha deve ter pelo menos 4 caracteres.' });
        return;
      }
      const res = onRegister({ fullName, email, cpf, phone, password });
      setFeedback(res);
    }
  };

  return (
    <section className="min-h-[80vh] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E3D] transition hover:text-[#E61E43]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </button>

        {!currentUser ? (
          <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <h1 className="text-center font-display text-2xl font-black text-[#0B1E3D]">
              {mode === 'login' ? 'Entrar na Conta' : 'Criar Conta'}
            </h1>
            <div className="my-4">
              <AnimatedDivider compact />
            </div>

            <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setFeedback(null);
                }}
                className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition ${
                  mode === 'login' ? 'bg-[#0B1E3D] text-white' : 'text-slate-600'
                }`}
              >
                Entrar
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setFeedback(null);
                }}
                className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition ${
                  mode === 'register' ? 'bg-[#0B1E3D] text-white' : 'text-slate-600'
                }`}
              >
                Cadastrar
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <>
                  <div>
                    <label className="mb-1 block text-xs font-bold text-slate-700">
                      Nome completo
                    </label>
                    <input
                      required
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">CPF</label>
                      <input
                        required
                        type="text"
                        value={cpf}
                        onChange={(e) => setCpf(formatCpf(e.target.value))}
                        placeholder="000.000.000-00"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Telefone
                      </label>
                      <input
                        required
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(formatPhone(e.target.value))}
                        placeholder="(27) 99999-9999"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                      />
                    </div>
                  </div>
                </>
              )}

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">E-mail</label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold text-slate-700">Senha</label>
                <input
                  required
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>

              {feedback && (
                <p
                  className={`rounded-xl px-3 py-2 text-xs font-bold ${
                    feedback.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-[#E61E43]'
                  }`}
                >
                  {feedback.message}
                </p>
              )}

              <button
                type="submit"
                className="w-full cursor-pointer rounded-xl bg-[#E61E43] py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-md transition hover:bg-[#C81235]"
              >
                {mode === 'login' ? 'Entrar' : 'Criar conta e salvar login'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Dados da conta */}
            <div className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0B1E3D] text-white">
                  <User className="h-7 w-7" />
                </div>
                <div>
                  <h1 className="font-display text-2xl font-black text-[#0B1E3D]">
                    {currentUser.fullName}
                  </h1>
                  <p className="text-xs text-slate-500">
                    {currentUser.email} • {currentUser.phone}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onLogout}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:border-[#E61E43] hover:text-[#E61E43]"
              >
                <LogOut className="h-4 w-4" />
                Sair
              </button>
            </div>

            <AnimatedDivider />

            {/* Últimas Compras */}
            <div>
              <h2 className="font-display text-2xl font-black text-[#0B1E3D]">
                Últimas Compras
              </h2>

              {currentUser.orders.length === 0 ? (
                <div className="mt-6 rounded-3xl border border-slate-200 bg-white py-14 text-center">
                  <ShoppingBag className="mx-auto h-10 w-10 text-slate-300" />
                  <p className="mt-3 text-sm font-semibold text-slate-500">
                    Você ainda não realizou pedidos com esta conta.
                  </p>
                </div>
              ) : (
                <div className="mt-6 space-y-4">
                  {currentUser.orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                        <div>
                          <p className="font-display text-base font-extrabold text-[#0B1E3D]">
                            Pedido #{order.id}
                          </p>
                          <p className="text-xs text-slate-500">
                            {new Date(order.createdAt).toLocaleString('pt-BR')}
                          </p>
                        </div>

                        <div className="flex items-center gap-4">
                          <span className="font-display text-lg font-black text-[#E61E43]">
                            {formatCurrency(order.total)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onBuyAgain(order)}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#E61E43] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white transition hover:bg-[#C81235]"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Comprar de novo
                          </button>
                        </div>
                      </div>

                      <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                        {order.items.map((item) => (
                          <li key={item.product.id} className="flex justify-between">
                            <span>
                              {item.quantity}x {item.product.name}
                            </span>
                            <span className="font-semibold text-[#0B1E3D]">
                              {formatCurrency(item.product.price * item.quantity)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
