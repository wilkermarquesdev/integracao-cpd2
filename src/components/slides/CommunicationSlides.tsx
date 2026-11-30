import React, { useState } from 'react';
import {
  Radio,
  Smartphone,
  Phone,
  CheckCircle2,
  XCircle,
  MessageSquare,
  Zap,
  Eye,
} from 'lucide-react';
import { SlideReveal, SlideSwapPanel } from '../SlideMotion';

export const Slide11CommunicationRadio: React.FC = () => {
  const [selectedChannel, setSelectedChannel] = useState<'radio' | 'celular' | 'ramal'>('radio');

  const channels = [
    {
      id: 'radio' as const,
      name: 'Rádio',
      icon: Radio,
      role: 'Comunicação imediata e coordenação operacional em tempo real.',
    },
    {
      id: 'celular' as const,
      name: 'Celular',
      icon: Smartphone,
      role: 'Atendimento ágil a clientes e demandas externas pelo WhatsApp corporativo.',
    },
    {
      id: 'ramal' as const,
      name: 'Ramal',
      icon: Phone,
      role: 'Comunicação direta entre setores internos e suporte técnico (Ramal 220).',
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full space-y-6">
      <SlideReveal delay={0.04} variant="slide-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Comunicação Corporativa · Rádio, Celular e Ramal
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Rádio Comunicador
          </h2>
        </div>

        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start lg:self-auto">
          {channels.map((ch) => {
            const Icon = ch.icon;
            const active = selectedChannel === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setSelectedChannel(ch.id)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-sky-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{ch.name}</span>
              </button>
            );
          })}
        </div>
      </SlideReveal>

      <SlideReveal delay={0.1} variant="slide-up">
        <SlideSwapPanel panelKey={selectedChannel}>
          <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
            <div className="text-sm lg:text-base text-slate-700 dark:text-slate-200">
              <span className="font-bold text-sky-600 dark:text-sky-400">
                {channels.find((c) => c.id === selectedChannel)?.name}:
              </span>{' '}
              {channels.find((c) => c.id === selectedChannel)?.role}
            </div>
          </div>
        </SlideSwapPanel>
      </SlideReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SlideReveal delay={0.14} variant="scale-fade" className="h-full">
          <div className="h-full p-6 lg:p-7 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-emerald-500/40 space-y-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-7 h-7 text-emerald-500 shrink-0" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Use rádio para:</h3>
            </div>

            <ul className="space-y-3">
              {[
                'Comunicação imediata',
                'Coordenação de tarefas em tempo real',
                'Situações operacionais ou emergenciais',
                'Avisos curtos e objetivos',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-base lg:text-lg text-slate-800 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </SlideReveal>

        <SlideReveal delay={0.2} variant="scale-fade" className="h-full">
          <div className="h-full p-6 lg:p-7 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-rose-500/40 space-y-4">
            <div className="flex items-center gap-3">
              <XCircle className="w-7 h-7 text-rose-500 shrink-0" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Não use rádio para:
              </h3>
            </div>

            <ul className="space-y-3">
              {[
                'Conversas longas',
                'Assuntos confidenciais',
                'Discussões, broncas ou fofoca',
                'Informações que precisam de registro formal',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-base lg:text-lg text-slate-800 dark:text-slate-200"
                >
                  <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </SlideReveal>
      </div>
    </div>
  );
};

export const Slide12PhoneWhatsapp: React.FC = () => {
  const [activeRule, setActiveRule] = useState<number>(0);

  const rules = [
    {
      title: 'Uso exclusivo corporativo',
      icon: Phone,
      type: 'allowed',
      detail: 'Celular exclusivo para comunicação interna entre setores e externa com clientes.',
    },
    {
      title: 'WhatsApp para clientes e trabalho',
      icon: MessageSquare,
      type: 'allowed',
      detail: 'Canal destinado exclusivamente ao atendimento de clientes e assuntos profissionais.',
    },
    {
      title: 'Acompanhamento constante no expediente',
      icon: Eye,
      type: 'allowed',
      detail: 'O aparelho deve ser acompanhado continuamente durante todo o horário de trabalho.',
    },
    {
      title: 'Respostas com atenção e agilidade',
      icon: Zap,
      type: 'allowed',
      detail: 'Prezar pela clareza, cordialidade e rapidez no retorno às solicitações.',
    },
    {
      title: 'Proibido uso pessoal no expediente',
      icon: XCircle,
      type: 'forbidden',
      detail: 'Não utilizar o aparelho corporativo ou pessoal para conversas particulares durante o trabalho.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-5 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
            Comunicação Corporativa · WhatsApp e Ramal
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            Celular / Ramal e WhatsApp
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
            Diretrizes para o uso do Ramal Celular e WhatsApp no ambiente corporativo do Grupo
            Evoluções.
          </p>
        </div>

        <SlideSwapPanel panelKey={activeRule}>
          <div className="p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Diretriz em destaque
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white">
              {rules[activeRule].title}
            </div>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {rules[activeRule].detail}
            </p>
          </div>
        </SlideSwapPanel>
      </SlideReveal>

      <div className="lg:col-span-7 space-y-3">
        {rules.map((rule, idx) => {
          const Icon = rule.icon;
          const isForbidden = rule.type === 'forbidden';
          const selected = idx === activeRule;
          return (
            <SlideReveal key={rule.title} delay={0.08 + idx * 0.045} variant="slide-up">
              <button
                type="button"
                onClick={() => setActiveRule(idx)}
                className={`w-full p-4 lg:p-5 rounded-xl border text-left transition-all flex items-center gap-4 ${
                  selected
                    ? isForbidden
                      ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                      : 'bg-sky-600 text-white border-sky-500 shadow-md'
                    : isForbidden
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300 hover:border-rose-500'
                      : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white hover:border-sky-500/50'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                    selected
                      ? 'bg-white/20 text-white'
                      : isForbidden
                        ? 'bg-rose-500/20 text-rose-500'
                        : 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base lg:text-lg font-bold">{rule.title}</div>
                  <div
                    className={`text-sm truncate ${
                      selected
                        ? 'text-white/85'
                        : isForbidden
                          ? 'text-rose-600/80 dark:text-rose-300/80'
                          : 'text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {rule.detail}
                  </div>
                </div>
              </button>
            </SlideReveal>
          );
        })}
      </div>
    </div>
  );
};
