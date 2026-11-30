import React, { useState } from 'react';
import {
  ShieldCheck,
  Network,
  Server,
  Users,
  Lock,
  Cloud,
  Laptop,
  KeyRound,
  Database,
  Scale,
  Activity,
  FileWarning,
  GraduationCap,
} from 'lucide-react';
import { GrupoEvolucoesLogo } from '../GrupoEvolucoesLogo';
import { SlideReveal, SlideSwapPanel } from '../SlideMotion';

export const Slide01Intro: React.FC = () => {
  const [selectedDomain, setSelectedDomain] = useState<number>(0);

  const domains = [
    {
      title: 'Segurança de Dados',
      icon: ShieldCheck,
      detail: 'Proteção de informações corporativas, prevenção contra vazamentos e conformidade com a LGPD.',
    },
    {
      title: 'Redes Corporativas',
      icon: Network,
      detail: 'Infraestrutura de conectividade segura, segmentação de tráfego e monitoramento contínuo.',
    },
    {
      title: 'Servidores e Infraestrutura',
      icon: Server,
      detail: 'Disponibilidade operacional, rotinas de backup, redundância e armazenamento centralizado.',
    },
    {
      title: 'Gestão de Equipes de TI',
      icon: Users,
      detail: 'Coordenação técnica do CPD, padronização de processos e suporte ágil aos colaboradores.',
    },
  ];

  const active = domains[selectedDomain];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-7 space-y-6">
        <div className="flex items-center gap-3 text-sm font-medium text-sky-600 dark:text-sky-400">
          <span>Integração CPD 2.0</span>
          <span aria-hidden="true">·</span>
          <span>Grupo Evoluções</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
            Wilker José
          </h1>
          <p className="text-xl lg:text-2xl font-medium text-slate-600 dark:text-slate-300">
            Encarregado de CPD
          </p>
        </div>

        <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
          Especialista em TI com anos de carreira dedicados à segurança de dados,
          redes, servidores e gestão de equipes de tecnologia.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <SlideReveal delay={0.14} variant="scale-fade">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <GraduationCap className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Graduação
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Análise de Sistemas
                </div>
              </div>
            </div>
          </SlideReveal>

          <SlideReveal delay={0.2} variant="scale-fade">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
              <ShieldCheck className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  Pós-Graduação
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400">
                  Segurança da Informação
                </div>
              </div>
            </div>
          </SlideReveal>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.14} variant="scale-fade" className="lg:col-span-5 flex flex-col gap-5">
        <div className="p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-5">
            <GrupoEvolucoesLogo />
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              CPD · TI
            </span>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Áreas de domínio — selecione para explorar
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {domains.map((dom, idx) => {
                const Icon = dom.icon;
                const isSelected = idx === selectedDomain;
                return (
                  <button
                    key={dom.title}
                    type="button"
                    onClick={() => setSelectedDomain(idx)}
                    className={`flex items-center gap-2.5 p-3 rounded-xl text-left transition-all border ${
                      isSelected
                        ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                        : 'bg-white dark:bg-slate-950/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium leading-snug">{dom.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <SlideSwapPanel panelKey={selectedDomain}>
            <div className="p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
              <div className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
                {active.title}
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {active.detail}
              </p>
            </div>
          </SlideSwapPanel>
        </div>
      </SlideReveal>
    </div>
  );
};

export const Slide02SecurityCover: React.FC = () => {
  const [activeLayer, setActiveLayer] = useState<number>(0);

  const layers = [
    {
      title: 'Criptografia',
      icon: Lock,
      desc: 'Dados codificados em trânsito e em repouso para impedir leitura não autorizada.',
    },
    {
      title: 'Segurança em Nuvem',
      icon: Cloud,
      desc: 'Backups externos e proteção de ambientes conectados com controle de acesso rigoroso.',
    },
    {
      title: 'Proteção de Endpoints',
      icon: Laptop,
      desc: 'Computadores, estações de trabalho e dispositivos monitorados e protegidos contra ameaças.',
    },
    {
      title: 'Autenticação (2FA)',
      icon: KeyRound,
      desc: 'Verificação em dois fatores garantindo que apenas usuários legítimos acessem os sistemas.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-6 space-y-6">
        <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
          Módulo 01 · Proteção de Dados · Privacidade · Resiliência Cibernética
        </div>

        <h1 className="text-4xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
          Segurança da Informação
        </h1>

        <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
          Monitoramento contínuo e boas práticas diárias para proteger o ambiente digital do
          Grupo Evoluções contra falhas, invasões e perda de dados.
        </p>

        <SlideSwapPanel panelKey={activeLayer} className="max-w-xl">
          <div className="p-5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
              Camada em destaque
            </div>
            <div className="text-xl font-bold text-slate-900 dark:text-white mb-1">
              {layers[activeLayer].title}
            </div>
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {layers[activeLayer].desc}
            </p>
          </div>
        </SlideSwapPanel>
      </SlideReveal>

      <SlideReveal delay={0.14} variant="scale-fade" className="lg:col-span-6">
        <div className="p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm font-semibold text-slate-900 dark:text-white">
              Arquitetura de Proteção 24/7
            </span>
            <span className="text-xs font-mono text-sky-600 dark:text-sky-400">
              Sistema Protegido
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {layers.map((layer, index) => {
              const Icon = layer.icon;
              const selected = index === activeLayer;
              return (
                <SlideReveal key={layer.title} delay={0.12 + index * 0.05} variant="scale-fade">
                  <button
                    type="button"
                    onClick={() => setActiveLayer(index)}
                    className={`w-full h-full p-5 rounded-xl text-left transition-all border flex flex-col gap-3 ${
                      selected
                        ? 'bg-sky-600 text-white border-sky-500 shadow-md'
                        : 'bg-white dark:bg-slate-950/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        selected
                          ? 'bg-white/20 text-white'
                          : 'bg-sky-500/10 text-sky-600 dark:text-sky-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-base font-semibold">{layer.title}</div>
                      <div
                        className={`text-xs mt-1 line-clamp-2 ${
                          selected ? 'text-sky-100' : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {layer.desc}
                      </div>
                    </div>
                  </button>
                </SlideReveal>
              );
            })}
          </div>
        </div>
      </SlideReveal>
    </div>
  );
};

export const Slide03WhatIsSecurity: React.FC = () => {
  const [selectedAsset, setSelectedAsset] = useState<number>(0);

  const assets = [
    {
      name: 'Dados',
      icon: Database,
      risk: 'Roubo, vazamento ou adulteração de informações comerciais e financeiras.',
      control: 'Classificação da informação, criptografia e armazenamento centralizado.',
    },
    {
      name: 'Dispositivos',
      icon: Laptop,
      risk: 'Infecção por malware, uso indevido ou acesso físico não autorizado.',
      control: 'Uso exclusivamente profissional, bloqueio de tela e antivírus gerenciado.',
    },
    {
      name: 'Servidores',
      icon: Server,
      risk: 'Indisponibilidade, falha de hardware ou sequestro de dados (ransomware).',
      control: 'Backups rotineiros, redundância e acesso administrativo restrito.',
    },
    {
      name: 'Sistemas',
      icon: ShieldCheck,
      risk: 'Compartilhamento de logins e permissões excessivas além da função.',
      control: 'Credenciais individuais, troca periódica de senhas e menor privilégio.',
    },
    {
      name: 'Redes',
      icon: Network,
      risk: 'Interceptação de tráfego ou acesso a sites maliciosos durante o expediente.',
      control: 'Firewall atualizado, monitoramento de tráfego e restrição de navegação.',
    },
  ];

  const current = assets[selectedAsset];

  return (
    <div className="flex flex-col justify-center h-full space-y-8">
      <SlideReveal delay={0.04} variant="slide-up" className="max-w-4xl space-y-3">
        <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
          Fundamentos da Segurança da Informação
        </div>
        <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          O que é segurança da informação?
        </h2>
        <p className="text-xl lg:text-2xl text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
          É uma série de ações adotadas estrategicamente para controlar e evitar riscos de{' '}
          <span className="text-slate-900 dark:text-white font-semibold">
            roubo, danos e perdas
          </span>{' '}
          dos dados, dispositivos, servidores, sistemas e redes.
        </p>
      </SlideReveal>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-5 gap-3">
          {assets.map((asset, idx) => {
            const Icon = asset.icon;
            const active = idx === selectedAsset;
            return (
              <SlideReveal key={asset.name} delay={0.1 + idx * 0.045} variant="scale-fade" className="h-full">
                <button
                  type="button"
                  onClick={() => setSelectedAsset(idx)}
                  className={`w-full h-full p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-3 transition-all ${
                    active
                      ? 'bg-sky-600 text-white border-sky-500 shadow-md'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  <Icon className="w-7 h-7" />
                  <span className="text-sm font-semibold">{asset.name}</span>
                </button>
              </SlideReveal>
            );
          })}
        </div>

        <SlideReveal delay={0.2} variant="scale-fade" className="lg:col-span-5">
          <SlideSwapPanel panelKey={selectedAsset} className="h-full">
            <div className="h-full p-6 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-sky-600 dark:text-sky-400 mb-1">
                  Ativo Selecionado · 0{selectedAsset + 1} / 05
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Proteção de {current.name}
                </h3>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-semibold text-rose-600 dark:text-rose-400 mb-1">
                    Risco Evitado
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{current.risk}</p>
                </div>
                <div className="p-3.5 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800">
                  <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mb-1">
                    Ação Estratégica
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300">{current.control}</p>
                </div>
              </div>
            </div>
          </SlideSwapPanel>
        </SlideReveal>
      </div>
    </div>
  );
};

export const Slide04WhyImportant: React.FC = () => {
  const [spotlight, setSpotlight] = useState<number>(0);

  const pillars = [
    {
      num: '01',
      title: 'Proteção de Dados Sensíveis',
      icon: FileWarning,
      summary:
        'Evita o roubo, a perda ou o acesso não autorizado a informações pessoais e financeiras.',
      impact: 'Preserva a confiança de clientes, parceiros e colaboradores do Grupo Evoluções.',
    },
    {
      num: '02',
      title: 'Garantia da Tríade Básica',
      icon: ShieldCheck,
      summary:
        'Assegura a confidencialidade (acesso restrito), a integridade (dados sem alterações indevidas) e a disponibilidade (sistemas ativos quando necessários).',
      impact: 'Equilíbrio técnico contínuo em todas as operações diárias do CPD.',
    },
    {
      num: '03',
      title: 'Continuidade dos Negócios',
      icon: Activity,
      summary:
        'Impede paradas bruscas e prejuízos operacionais causados por ataques cibernéticos ou falhas técnicas.',
      impact: 'Mantém os setores produtivos em operação mesmo diante de incidentes externos.',
    },
    {
      num: '04',
      title: 'Conformidade Legal (LGPD)',
      icon: Scale,
      summary:
        'Ajuda a cumprir exigências de leis de proteção de dados, como a LGPD no Brasil, evitando multas severas.',
      impact: 'Previne sanções regulatórias, processos judiciais e danos à reputação corporativa.',
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full space-y-6">
      <SlideReveal delay={0.04} variant="slide-up" className="space-y-2">
        <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
          Fundamentos · Valor Estratégico
        </div>
        <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white">
          Por que a segurança da informação é importante?
        </h2>
      </SlideReveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
        {pillars.map((item, idx) => {
          const Icon = item.icon;
          const active = idx === spotlight;
          return (
            <SlideReveal key={item.num} delay={0.1 + idx * 0.055} variant="scale-fade" className="h-full">
              <button
                type="button"
                onClick={() => setSpotlight(idx)}
                className={`w-full h-full p-6 rounded-2xl border text-left transition-all flex flex-col justify-between gap-4 ${
                  active
                    ? 'bg-sky-600 text-white border-sky-500 shadow-lg'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-sm font-semibold tabular-nums ${
                        active ? 'text-sky-100' : 'text-sky-600 dark:text-sky-400'
                      }`}
                    >
                      {item.num}.
                    </span>
                    <h3 className="text-xl lg:text-2xl font-bold">{item.title}</h3>
                  </div>
                  <Icon
                    className={`w-6 h-6 shrink-0 ${
                      active ? 'text-white' : 'text-slate-400 dark:text-slate-500'
                    }`}
                  />
                </div>

                <p
                  className={`text-base lg:text-lg leading-relaxed ${
                    active ? 'text-sky-50' : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {item.summary}
                </p>

                <div
                  className={`text-xs pt-3 border-t ${
                    active
                      ? 'border-white/20 text-sky-100'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                  }`}
                >
                  Impacto: {item.impact}
                </div>
              </button>
            </SlideReveal>
          );
        })}
      </div>
    </div>
  );
};
