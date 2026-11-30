import React, { useState } from 'react';
import {
  KeyRound,
  ShieldAlert,
  DatabaseBackup,
  UserCheck,
  Monitor,
  CheckCircle2,
  XCircle,
  AlertTriangle,
} from 'lucide-react';
import { SlideReveal } from '../SlideMotion';

export const Slide09SecurityMeasures: React.FC = () => {
  const [sampleMode, setSampleMode] = useState<'fraca' | 'forte'>('fraca');

  const measures = [
    {
      title: 'Senhas fortes + Autenticação em Dois Fatores (2FA)',
      icon: KeyRound,
      desc: 'Camada extra contra roubo de credenciais e acessos indevidos.',
    },
    {
      title: 'Firewall e antivírus atualizados',
      icon: ShieldAlert,
      desc: 'Barreira ativa contra invasões de rede e softwares maliciosos.',
    },
    {
      title: 'Backups regulares dos dados',
      icon: DatabaseBackup,
      desc: 'Cópias periódicas garantindo recuperação ágil após qualquer falha.',
    },
    {
      title: 'Controle de acesso por níveis de permissão',
      icon: UserCheck,
      desc: 'Cada colaborador acessa somente os recursos da sua função.',
    },
  ];

  const stats = [
    {
      value: '80%',
      label: 'das violações ligadas a senhas fracas ou credenciais roubadas',
    },
    {
      value: '37%',
      label: 'dos usuários utilizavam autenticação em dois fatores (2FA)',
    },
    {
      value: '51%',
      label: 'compartilham senhas com colegas para acessar contas corporativas',
    },
    {
      value: '59%',
      label: 'ainda confiam apenas na memória para gerenciar senhas',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-7 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Defesa Prática · Sustentação da Tríade CIA
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Medidas de Segurança
          </h2>
          <p className="text-base lg:text-lg text-slate-600 dark:text-slate-300">
            Ações adotadas para proteger dados e sistemas contra acessos não autorizados,
            alterações indevidas ou indisponibilidade.
          </p>
        </div>

        <div className="space-y-3">
          {measures.map((m, idx) => {
            const Icon = m.icon;
            return (
              <SlideReveal key={m.title} delay={0.1 + idx * 0.045} variant="slide-up">
                <div className="flex items-start gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base lg:text-lg font-bold text-slate-900 dark:text-white">
                      {m.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{m.desc}</p>
                  </div>
                </div>
              </SlideReveal>
            );
          })}
        </div>
      </SlideReveal>

      <SlideReveal delay={0.16} variant="scale-fade" className="lg:col-span-5 space-y-4">
        <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Indicadores de Risco com Senhas
            </h3>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              Password Security
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div
                key={s.value}
                className="p-3.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800"
              >
                <div className="text-2xl lg:text-3xl font-bold font-mono text-sky-600 dark:text-sky-400 tabular-nums">
                  {s.value}
                </div>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-snug">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Comparativo em Tempo Real
              </span>
              <div className="flex items-center gap-1 p-1 rounded-lg bg-slate-200/80 dark:bg-slate-950">
                <button
                  type="button"
                  onClick={() => setSampleMode('fraca')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    sampleMode === 'fraca'
                      ? 'bg-rose-600 text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Senha Fraca
                </button>
                <button
                  type="button"
                  onClick={() => setSampleMode('forte')}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    sampleMode === 'forte'
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  Senha Forte + 2FA
                </button>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <span className="font-mono text-sm text-slate-900 dark:text-white">
                {sampleMode === 'fraca' ? '123456' : 'Ev0l#Cpd!2026 + MFA'}
              </span>
              <span
                className={`text-xs font-semibold ${
                  sampleMode === 'fraca'
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {sampleMode === 'fraca' ? 'Quebrada em < 1 seg' : 'Alta Resiliência'}
              </span>
            </div>
          </div>
        </div>
      </SlideReveal>
    </div>
  );
};

export const Slide10EquipmentUsage: React.FC = () => {
  const [view, setView] = useState<'regras' | 'sancoes'>('regras');

  return (
    <div className="flex flex-col justify-center h-full space-y-6">
      <SlideReveal delay={0.04} variant="slide-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Normas Internas · Estações de Trabalho
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Uso Correto dos Equipamentos
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setView('regras')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              view === 'regras'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Uso dos Computadores
          </button>
          <button
            type="button"
            onClick={() => setView('sancoes')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              view === 'sancoes'
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Sanções Aplicáveis
          </button>
        </div>
      </SlideReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <SlideReveal delay={0.1} variant="scale-fade" className="lg:col-span-7">
          <div
            className={`h-full p-6 lg:p-8 rounded-2xl border transition-all flex flex-col justify-between gap-6 ${
              view === 'regras'
                ? 'bg-slate-100 dark:bg-slate-900 border-sky-500/50'
                : 'bg-slate-100/60 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 opacity-80'
            }`}
          >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <Monitor className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Uso dos Computadores
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Regras obrigatórias durante todo o expediente
              </p>
            </div>
          </div>

          <div className="space-y-3.5">
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              <span className="text-base lg:text-lg font-medium text-slate-800 dark:text-slate-200">
                Uso exclusivo para atividades profissionais
              </span>
            </div>
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
              <span className="text-base lg:text-lg font-medium text-slate-800 dark:text-slate-200">
                Diretamente relacionado à função exercida
              </span>
            </div>
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30">
              <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
              <span className="text-base lg:text-lg font-semibold text-rose-700 dark:text-rose-300">
                Proibido uso pessoal, jogos ou entretenimento fora do contexto de trabalho
              </span>
            </div>
          </div>
          </div>
        </SlideReveal>

        <SlideReveal delay={0.18} variant="scale-fade" className="lg:col-span-5">
          <div
            className={`h-full p-6 lg:p-8 rounded-2xl border transition-all flex flex-col justify-between gap-6 ${
              view === 'sancoes'
                ? 'bg-slate-100 dark:bg-slate-900 border-rose-500/50'
                : 'bg-slate-100/80 dark:bg-slate-900/70 border-slate-200 dark:border-slate-800'
            }`}
          >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Sanções</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Em caso de descumprimento das normas
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { step: '01', label: 'Advertência', desc: 'Registro formal de orientação ao colaborador.' },
              { step: '02', label: 'Suspensão', desc: 'Afastamento disciplinar em caso de reincidência ou gravidade.' },
              {
                step: '03',
                label: 'Outras penalidades conforme normas internas',
                desc: 'Medidas previstas no regimento do Grupo Evoluções.',
              },
            ].map((s) => (
              <div
                key={s.step}
                className="p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-start gap-3.5"
              >
                <span className="font-mono text-sm font-bold text-amber-600 dark:text-amber-400 tabular-nums mt-0.5">
                  {s.step}
                </span>
                <div>
                  <div className="text-base font-bold text-slate-900 dark:text-white">
                    {s.label}
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400 mt-0.5">{s.desc}</div>
                </div>
              </div>
            ))}
          </div>
          </div>
        </SlideReveal>
      </div>
    </div>
  );
};
