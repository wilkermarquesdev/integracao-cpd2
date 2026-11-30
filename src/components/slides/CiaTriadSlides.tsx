import React, { useState } from 'react';
import {
  Lock,
  ShieldCheck,
  Server,
  KeyRound,
  FileCheck2,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Cloud,
  RefreshCw,
  GitBranch,
  History,
} from 'lucide-react';
import { SlideReveal, SlideSwapPanel } from '../SlideMotion';

type CiaKey = 'confidencialidade' | 'integridade' | 'disponibilidade';

const CIA_DATA: Record<
  CiaKey,
  {
    title: string;
    subtitle: string;
    accentText: string;
    accentBg: string;
    accentBorder: string;
    controls: string[];
  }
> = {
  confidencialidade: {
    title: 'Confidencialidade',
    subtitle: 'Garantir que a informação seja acessada apenas por pessoas autorizadas.',
    accentText: 'text-sky-600 dark:text-sky-400',
    accentBg: 'bg-sky-600',
    accentBorder: 'border-sky-500',
    controls: [
      'Controle de acesso por perfis e permissões',
      'Autenticação segura (senhas fortes e MFA)',
      'Criptografia de dados em trânsito e em repouso',
      'Classificação da informação (pública, interna, confidencial, restrita)',
      'Princípio do menor privilégio',
    ],
  },
  integridade: {
    title: 'Integridade',
    subtitle: 'Garantir que a informação seja exata, consistente e não sofra alterações sem autorização.',
    accentText: 'text-emerald-600 dark:text-emerald-400',
    accentBg: 'bg-emerald-600',
    accentBorder: 'border-emerald-500',
    controls: [
      'Backup para restaurar dados originais após falhas',
      'Assinatura digital para evidenciar alterações em documentos',
      'Checksum / Hash para verificar modificações em arquivos',
      'Logs de auditoria para rastrear quem alterou o quê',
    ],
  },
  disponibilidade: {
    title: 'Disponibilidade',
    subtitle: 'Garantir que informações e sistemas estejam acessíveis quando necessário para usuários autorizados.',
    accentText: 'text-amber-600 dark:text-amber-400',
    accentBg: 'bg-amber-600',
    accentBorder: 'border-amber-500',
    controls: [
      'Alta disponibilidade (redundância de servidores)',
      'Backup em nuvem para acesso mesmo após falha local',
      'Balanceamento de carga para evitar sobrecarga',
      'Plano de recuperação de desastres (DRP)',
    ],
  },
};

export const Slide05CiaTriad: React.FC = () => {
  const [selected, setSelected] = useState<CiaKey>('confidencialidade');
  const current = CIA_DATA[selected];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="scale-fade" className="lg:col-span-6 flex flex-col items-center justify-center">
        <div className="w-full max-w-md space-y-4">
          <div className="text-center space-y-1">
            <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
              Tríade CIA · Clique em um pilar
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-slate-900 dark:text-white">
              Triângulo da Segurança da Informação
            </h2>
          </div>

          <div className="relative aspect-[4/3.6] w-full flex items-center justify-center">
            <svg viewBox="0 0 400 350" className="w-full h-full">
              {/* Triangle Connecting Lines */}
              <polygon
                points="200,58 64,282 336,282"
                className="fill-slate-100/80 dark:fill-slate-900/90 stroke-slate-300 dark:stroke-slate-700"
                strokeWidth="3"
              />
              {/* Highlighted Edges */}
              <line
                x1="200"
                y1="58"
                x2="64"
                y2="282"
                stroke={
                  selected === 'confidencialidade' || selected === 'integridade'
                    ? '#0284C7'
                    : '#475569'
                }
                strokeWidth="3"
                strokeDasharray="6 4"
              />
              <line
                x1="200"
                y1="58"
                x2="336"
                y2="282"
                stroke={
                  selected === 'confidencialidade' || selected === 'disponibilidade'
                    ? '#0284C7'
                    : '#475569'
                }
                strokeWidth="3"
                strokeDasharray="6 4"
              />
              <line
                x1="64"
                y1="282"
                x2="336"
                y2="282"
                stroke={
                  selected === 'integridade' || selected === 'disponibilidade'
                    ? '#10B981'
                    : '#475569'
                }
                strokeWidth="3"
                strokeDasharray="6 4"
              />

              {/* Center Core */}
              <circle
                cx="200"
                cy="202"
                r="46"
                className="fill-white dark:fill-slate-950 stroke-slate-300 dark:stroke-slate-700"
                strokeWidth="2"
              />
              <text
                x="200"
                y="198"
                textAnchor="middle"
                className="fill-slate-900 dark:fill-white font-display font-bold text-sm"
              >
                TRÍADE
              </text>
              <text
                x="200"
                y="216"
                textAnchor="middle"
                className="fill-sky-600 dark:fill-sky-400 font-mono font-semibold text-xs"
              >
                CIA
              </text>
            </svg>

            {/* Interactive Vertex Buttons */}
            <button
              type="button"
              onClick={() => setSelected('confidencialidade')}
              className={`absolute top-2 left-1/2 -translate-x-1/2 px-4 py-2.5 rounded-xl border font-semibold text-sm flex items-center gap-2 transition-all whitespace-nowrap ${
                selected === 'confidencialidade'
                  ? 'bg-sky-600 text-white border-sky-400 shadow-lg scale-105'
                  : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-sky-500'
              }`}
            >
              <Lock className="w-4 h-4" />
              <span>Confidencialidade</span>
            </button>

            <button
              type="button"
              onClick={() => setSelected('integridade')}
              className={`absolute bottom-2 left-2 sm:left-4 px-4 py-2.5 rounded-xl border font-semibold text-sm flex items-center gap-2 transition-all whitespace-nowrap ${
                selected === 'integridade'
                  ? 'bg-emerald-600 text-white border-emerald-400 shadow-lg scale-105'
                  : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-emerald-500'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Integridade</span>
            </button>

            <button
              type="button"
              onClick={() => setSelected('disponibilidade')}
              className={`absolute bottom-2 right-2 sm:right-4 px-4 py-2.5 rounded-xl border font-semibold text-sm flex items-center gap-2 transition-all whitespace-nowrap ${
                selected === 'disponibilidade'
                  ? 'bg-amber-600 text-white border-amber-400 shadow-lg scale-105'
                  : 'bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-amber-500'
              }`}
            >
              <Server className="w-4 h-4" />
              <span>Disponibilidade</span>
            </button>
          </div>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.14} variant="slide-up" className="lg:col-span-6">
        <div className="p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-center gap-2">
            {(['confidencialidade', 'integridade', 'disponibilidade'] as CiaKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  selected === key
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-950'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {CIA_DATA[key].title}
              </button>
            ))}
          </div>

          <SlideSwapPanel panelKey={selected} className="space-y-6">
            <div className="space-y-2">
              <h3 className={`text-3xl lg:text-4xl font-bold ${current.accentText}`}>
                {current.title}
              </h3>
              <p className="text-lg text-slate-700 dark:text-slate-200 leading-relaxed">
                {current.subtitle}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Principais controles aplicados
              </div>
              <ul className="space-y-2.5">
                {current.controls.map((ctrl) => (
                  <li
                    key={ctrl}
                    className="flex items-start gap-3 p-3 rounded-xl bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 text-sm lg:text-base text-slate-800 dark:text-slate-200"
                  >
                    <CheckCircle2 className={`w-5 h-5 shrink-0 mt-0.5 ${current.accentText}`} />
                    <span>{ctrl}</span>
                  </li>
                ))}
              </ul>
            </div>
          </SlideSwapPanel>
        </div>
      </SlideReveal>
    </div>
  );
};

export const Slide06Confidentiality: React.FC = () => {
  const [classification, setClassification] = useState<number>(2);

  const levels = [
    {
      level: 'Pública',
      example: 'Materiais institucionais e comunicados abertos ao mercado.',
      access: 'Livre acesso após aprovação institucional.',
    },
    {
      level: 'Interna',
      example: 'Normas operacionais, comunicados de ramais e manuais de integração.',
      access: 'Exclusiva para colaboradores ativos do Grupo Evoluções.',
    },
    {
      level: 'Confidencial',
      example: 'Dados de clientes, contratos comerciais e relatórios financeiros.',
      access: 'Restrita por perfil e autorização formal da função.',
    },
    {
      level: 'Restrita',
      example: 'Credenciais administrativas, chaves criptográficas e dados estratégicos da Diretoria.',
      access: 'Acesso mínimo estrito com MFA e registro de auditoria.',
    },
  ];

  const controls = [
    { title: 'Controle de acesso', desc: 'Perfis e permissões vinculados ao cargo.' },
    { title: 'Autenticação', desc: 'Uso de senha individual e MFA (múltiplo fator).' },
    { title: 'Criptografia', desc: 'Proteção de dados em trânsito e em repouso.' },
    { title: 'Classificação da informação', desc: 'Pública, interna, confidencial e restrita.' },
    { title: 'Princípio do menor privilégio', desc: 'Acesso somente ao estritamente necessário.' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-7 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Parte da Tríade CIA · Confidencialidade, Integridade e Disponibilidade
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Confidencialidade
          </h2>
          <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300">
            Garantir que a informação seja acessada{' '}
            <span className="font-semibold text-slate-900 dark:text-white">
              apenas por pessoas autorizadas
            </span>
            .
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {controls.map((item, idx) => (
            <SlideReveal
              key={item.title}
              delay={0.1 + idx * 0.045}
              variant="scale-fade"
              className={idx === 4 ? 'sm:col-span-2' : ''}
            >
              <div className="h-full p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <div className="text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1">{item.desc}</div>
              </div>
            </SlideReveal>
          ))}
        </div>
      </SlideReveal>

      <SlideReveal delay={0.16} variant="scale-fade" className="lg:col-span-5">
        <div className="p-6 lg:p-7 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <KeyRound className="w-5 h-5 text-sky-600 dark:text-sky-400" />
              <span className="text-base font-bold text-slate-900 dark:text-white">
                Simulador de Classificação
              </span>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">4 Níveis</span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            {levels.map((lvl, idx) => (
              <button
                key={lvl.level}
                type="button"
                onClick={() => setClassification(idx)}
                className={`px-3 py-2.5 rounded-xl text-sm font-semibold border transition-all ${
                  classification === idx
                    ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                    : 'bg-white dark:bg-slate-950/70 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                }`}
              >
                {lvl.level}
              </button>
            ))}
          </div>

          <SlideSwapPanel panelKey={classification}>
            <div className="p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-3">
              <div>
                <div className="text-xs font-medium text-sky-600 dark:text-sky-400">
                  Nível Selecionado
                </div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white">
                  {levels[classification].level}
                </div>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Exemplos
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                  {levels[classification].example}
                </p>
              </div>
              <div>
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Regra de Acesso
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                  {levels[classification].access}
                </p>
              </div>
            </div>
          </SlideSwapPanel>
        </div>
      </SlideReveal>
    </div>
  );
};

export const Slide07Integrity: React.FC = () => {
  const [tampered, setTampered] = useState(false);

  const mechanisms = [
    {
      title: 'Backup',
      icon: History,
      desc: 'Restaura dados originais com fidelidade após falhas ou incidentes.',
    },
    {
      title: 'Assinatura digital',
      icon: FileCheck2,
      desc: 'Evidencia imediatamente qualquer alteração indevida no documento.',
    },
    {
      title: 'Checksum / Hash',
      icon: ShieldCheck,
      desc: 'Verifica matematicamente se o arquivo foi modificado.',
    },
    {
      title: 'Log de auditoria',
      icon: Eye,
      desc: 'Rastreia com precisão quem alterou qual registro e em qual horário.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-7 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
            Parte da Tríade CIA · Confidencialidade, Integridade e Disponibilidade
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Integridade
          </h2>
          <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300">
            Garantir que a informação seja{' '}
            <span className="font-semibold text-slate-900 dark:text-white">
              exata, consistente
            </span>{' '}
            e não sofra alterações sem autorização.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {mechanisms.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SlideReveal key={item.title} delay={0.1 + idx * 0.05} variant="scale-fade">
                <div className="h-full p-5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2.5 text-emerald-600 dark:text-emerald-400">
                    <Icon className="w-5 h-5" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm lg:text-base text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </SlideReveal>
            );
          })}
        </div>
      </SlideReveal>

      <SlideReveal delay={0.16} variant="scale-fade" className="lg:col-span-5">
        <div className="p-6 lg:p-7 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Demonstração Prática · Checksum / Hash
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              Verificador de Integridade
            </h3>
          </div>

          <div className="p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-slate-500 dark:text-slate-400">Arquivo</span>
              <span className="text-slate-900 dark:text-white font-medium">
                contrato_evolucoes.pdf
              </span>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Valor Registrado:
              </div>
              <div className="font-mono text-sm p-2 rounded-lg bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
                {tampered ? 'R$ 18.500,00 (alterado)' : 'R$ 12.500,00 (original)'}
              </div>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-slate-500 dark:text-slate-400">Hash SHA-256 Atual:</div>
              <div
                className={`font-mono text-xs break-all p-2.5 rounded-lg border ${
                  tampered
                    ? 'bg-rose-500/10 border-rose-500/40 text-rose-600 dark:text-rose-400'
                    : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {tampered
                  ? '9f4a8c12e0b741d3...71e9a4c2 (DIVERGENTE)'
                  : '3a7bd3e2360a3d29...8f4c109b (VÁLIDO)'}
              </div>
            </div>
          </div>

          <div
            className={`flex items-center gap-3 p-3.5 rounded-xl border text-sm font-semibold ${
              tampered
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
                : 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {tampered ? (
              <>
                <AlertTriangle className="w-5 h-5 shrink-0" />
                <span>Alteração indevida detectada pelo Checksum</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>Documento íntegro e sem modificações</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setTampered((v) => !v)}
            className="w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition-opacity"
          >
            {tampered ? 'Restaurar via Backup Original' : 'Simular Alteração Não Autorizada'}
          </button>
        </div>
      </SlideReveal>
    </div>
  );
};

export const Slide08Availability: React.FC = () => {
  const [primaryDown, setPrimaryDown] = useState(false);

  const items = [
    {
      title: 'Alta disponibilidade (Redundância)',
      icon: Server,
      desc: 'Servidores espelhados evitam quedas abruptas do sistema.',
    },
    {
      title: 'Backup em nuvem',
      icon: Cloud,
      desc: 'Garante acesso e recuperação mesmo diante de falha física local.',
    },
    {
      title: 'Balanceamento de carga',
      icon: GitBranch,
      desc: 'Distribui os acessos simultâneos entre nós para evitar sobrecarga.',
    },
    {
      title: 'Plano de recuperação de desastres (DRP)',
      icon: RefreshCw,
      desc: 'Protocolo estruturado para restabelecimento rápido das operações.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-7 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium text-amber-600 dark:text-amber-400">
            Parte da Tríade CIA · Confidencialidade, Integridade e Disponibilidade
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Disponibilidade
          </h2>
          <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300">
            Garantir que informações e sistemas estejam{' '}
            <span className="font-semibold text-slate-900 dark:text-white">
              acessíveis quando necessário
            </span>
            , para usuários autorizados.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item, idx) => {
            const Icon = item.icon;
            return (
              <SlideReveal key={item.title} delay={0.1 + idx * 0.05} variant="scale-fade">
                <div className="h-full p-5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
                  <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
                    <Icon className="w-5 h-5 shrink-0" />
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm lg:text-base text-slate-600 dark:text-slate-300">
                    {item.desc}
                  </p>
                </div>
              </SlideReveal>
            );
          })}
        </div>
      </SlideReveal>

      <SlideReveal delay={0.16} variant="scale-fade" className="lg:col-span-5">
        <div className="p-6 lg:p-7 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Simulador Operacional
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Redundância & Failover
              </h3>
            </div>
            <span className="font-mono text-sm font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
              100% Online
            </span>
          </div>

          <div className="space-y-3">
            <div
              className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
                primaryDown
                  ? 'bg-rose-500/10 border-rose-500/40'
                  : 'bg-white dark:bg-slate-950/80 border-emerald-500/40'
              }`}
            >
              <div className="flex items-center gap-3">
                <Server
                  className={`w-5 h-5 ${
                    primaryDown
                      ? 'text-rose-600 dark:text-rose-400'
                      : 'text-emerald-600 dark:text-emerald-400'
                  }`}
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Servidor Principal (Nó A)
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {primaryDown ? 'Falha de hardware simulada' : 'Atendendo requisições normalmente'}
                  </div>
                </div>
              </div>
              <span
                className={`text-xs font-mono font-semibold ${
                  primaryDown
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-emerald-600 dark:text-emerald-400'
                }`}
              >
                {primaryDown ? 'OFFLINE' : 'ATIVO'}
              </span>
            </div>

            <div
              className={`p-4 rounded-xl border flex items-center justify-between transition-colors ${
                primaryDown
                  ? 'bg-emerald-500/10 border-emerald-500/50'
                  : 'bg-white dark:bg-slate-950/80 border-slate-200 dark:border-slate-800'
              }`}
            >
              <div className="flex items-center gap-3">
                <Server
                  className={`w-5 h-5 ${
                    primaryDown
                      ? 'text-emerald-600 dark:text-emerald-400'
                      : 'text-sky-600 dark:text-sky-400'
                  }`}
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white">
                    Servidor Redundante (Nó B)
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {primaryDown
                      ? 'Assumiu o tráfego automaticamente via DRP'
                      : 'Sincronizado em espera quente (Hot Standby)'}
                  </div>
                </div>
              </div>
              <span
                className={`text-xs font-mono font-semibold ${
                  primaryDown
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-sky-600 dark:text-sky-400'
                }`}
              >
                {primaryDown ? 'ASSUMIU' : 'STANDBY'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPrimaryDown((v) => !v)}
            className="w-full py-3 px-4 rounded-xl bg-amber-600 text-white font-semibold text-sm hover:bg-amber-500 transition-colors"
          >
            {primaryDown ? 'Restabelecer Servidor Principal' : 'Simular Queda do Servidor Principal'}
          </button>
        </div>
      </SlideReveal>
    </div>
  );
};
