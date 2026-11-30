import React, { useState } from 'react';
import {
  Video,
  CircleDot,
  CheckCircle2,
  XCircle,
  RotateCcw,
  PhoneCall,
  MessageCircle,
  Wrench,
  Laptop,
  Printer,
  ShieldCheck,
} from 'lucide-react';
import { GrupoEvolucoesLogo } from '../GrupoEvolucoesLogo';
import { SlideReveal, SlideSwapPanel } from '../SlideMotion';

export const Slide16ToolsMeetObs: React.FC = () => {
  const [toolTab, setToolTab] = useState<'meet' | 'obs'>('meet');
  const [obsStep, setObsStep] = useState<number>(0);

  const obsSteps = [
    {
      step: '01',
      title: 'Baixe e instale o OBS Studio',
      detail:
        'Acesse o site oficial do OBS Studio (obsproject.com) e baixe a versão compatível com o seu sistema operacional.',
    },
    {
      step: '02',
      title: 'Configure as fontes',
      detail:
        'Adicione as fontes de vídeo e áudio que você deseja gravar, como a tela da reunião e o microfone.',
    },
    {
      step: '03',
      title: 'Crie cenas',
      detail:
        'Crie cenas com diferentes layouts para alternar facilmente entre apresentações e participantes durante a reunião.',
    },
    {
      step: '04',
      title: 'Ajuste as configurações de gravação',
      detail:
        'Defina a qualidade do vídeo, o formato do arquivo (ex.: MP4/MKV) e a pasta segura onde os vídeos serão salvos.',
    },
    {
      step: '05',
      title: 'Inicie a gravação',
      detail: 'Clique no botão "Iniciar gravação" para começar a capturar a reunião.',
    },
    {
      step: '06',
      title: 'Encerre a gravação',
      detail: 'Clique no botão "Parar gravação" assim que a reunião terminar.',
    },
  ];

  return (
    <div className="flex flex-col justify-center h-full space-y-6">
      <SlideReveal delay={0.04} variant="slide-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Ferramentas Corporativas · Reuniões e Gravação
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Google Meet e OBS Studio
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setToolTab('meet')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
              toolTab === 'meet'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Video className="w-4 h-4" />
            <span>Google Meet</span>
          </button>
          <button
            type="button"
            onClick={() => setToolTab('obs')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center gap-2 transition-colors whitespace-nowrap ${
              toolTab === 'obs'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <CircleDot className="w-4 h-4" />
            <span>OBS Studio (6 Passos)</span>
          </button>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.12} variant="scale-fade">
        <SlideSwapPanel panelKey={toolTab}>
          {toolTab === 'meet' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Google Meet</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Plataforma oficial de videoconferências
                </p>
              </div>
            </div>

            <ul className="space-y-3.5">
              {[
                'Ferramenta do Google para videoconferências e reuniões online.',
                'Permite comunicação por vídeo, compartilhamento de tela e colaboração em tempo real.',
                'Ideal para trabalho remoto, treinamentos, aulas online e encontros virtuais.',
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-base lg:text-lg text-slate-800 dark:text-slate-200"
                >
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Fluxo Integrado
              </div>
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                Precisa gravar a reunião?
              </h4>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Utilize o OBS Studio para capturar tela e áudio localmente com controle completo de
                cenas e salvamento seguro nos servidores da empresa.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setToolTab('obs')}
              className="w-full py-3 px-4 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-500 transition-colors"
            >
              Abrir Guia do OBS Studio (6 Passos)
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {obsSteps.map((s, idx) => {
              const active = idx === obsStep;
              return (
                <button
                  key={s.step}
                  type="button"
                  onClick={() => setObsStep(idx)}
                  className={`p-4 rounded-xl border text-left transition-all flex items-start gap-3 ${
                    active
                      ? 'bg-sky-600 text-white border-sky-500 shadow-md'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  <span
                    className={`font-mono text-sm font-bold tabular-nums mt-0.5 ${
                      active ? 'text-sky-100' : 'text-sky-600 dark:text-sky-400'
                    }`}
                  >
                    {s.step}
                  </span>
                  <span className="text-sm lg:text-base font-semibold leading-snug">
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-5 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-6">
            <SlideSwapPanel panelKey={obsStep}>
              <div className="space-y-3">
                <div className="text-xs font-mono text-sky-600 dark:text-sky-400 tabular-nums">
                  Passo {obsSteps[obsStep].step} de 06 · OBS Studio
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {obsSteps[obsStep].title}
                </h3>
                <p className="text-base lg:text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                  {obsSteps[obsStep].detail}
                </p>
              </div>
            </SlideSwapPanel>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setObsStep((p) => (p > 0 ? p - 1 : 0))}
                disabled={obsStep === 0}
                className="flex-1 py-2.5 px-4 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40"
              >
                Passo Anterior
              </button>
              <button
                type="button"
                onClick={() => setObsStep((p) => (p < obsSteps.length - 1 ? p + 1 : 0))}
                className="flex-1 py-2.5 px-4 rounded-xl bg-sky-600 text-white text-sm font-semibold hover:bg-sky-500 transition-colors"
              >
                {obsStep === obsSteps.length - 1 ? 'Reiniciar Guia' : 'Próximo Passo'}
              </button>
            </div>
          </div>
        </div>
      )}
        </SlideSwapPanel>
      </SlideReveal>
    </div>
  );
};

interface QuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    question: 'Onde devem ser salvos os arquivos gerados ou recebidos no trabalho?',
    options: [
      'Em pen drive pessoal para facilitar o transporte',
      'Exclusivamente nos servidores da empresa',
      'Na área de trabalho pessoal sem backup',
    ],
    correctIndex: 1,
    explanation:
      'Todos os arquivos devem ser salvos exclusivamente nos servidores da empresa. Mídias externas são proibidas sem autorização formal da Diretoria.',
  },
  {
    question: 'Para qual situação NÃO se deve utilizar o Rádio Comunicador?',
    options: [
      'Comunicação imediata e avisos curtos',
      'Situações operacionais ou emergenciais',
      'Assuntos confidenciais ou conversas longas',
    ],
    correctIndex: 2,
    explanation:
      'O rádio é aberto para agilidade operacional; assuntos confidenciais, conversas longas ou registros formais não devem passar pelo rádio.',
  },
  {
    question: 'O que garante o pilar de Integridade na Tríade CIA?',
    options: [
      'Que a informação seja exata, consistente e sem alterações indevidas',
      'Que qualquer pessoa externa possa baixar arquivos públicos',
      'Que o Wi-Fi funcione para redes sociais pessoais',
    ],
    correctIndex: 0,
    explanation:
      'Integridade assegura que os dados permaneçam exatos e livres de modificações não autorizadas, usando backups, assinatura digital, hash e logs.',
  },
  {
    question: 'Ao detectar falha em computador ou impressora, quem acionar imediatamente?',
    options: [
      'Tentar abrir o equipamento por conta própria',
      'Acionar o CPD / Departamento de TI responsável (Ramal 220)',
      'Compartilhar a senha com outro colega para usar o PC dele',
    ],
    correctIndex: 1,
    explanation:
      'O usuário deve acionar imediatamente o CPD (Wilker José · Ramal 220 · (62) 9 9835-1405) e nunca compartilhar credenciais individuais.',
  },
];

export const Slide17Quiz: React.FC = () => {
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);

  const current = QUIZ_QUESTIONS[qIndex];
  const answered = selectedOpt !== null;
  const isCorrect = selectedOpt === current.correctIndex;

  const handleSelect = (idx: number) => {
    if (answered) return;
    setSelectedOpt(idx);
    if (idx === current.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (qIndex < QUIZ_QUESTIONS.length - 1) {
      setQIndex((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setQIndex(0);
      setSelectedOpt(null);
      setScore(0);
    }
  };

  return (
    <div className="flex flex-col justify-center h-full space-y-6 max-w-5xl mx-auto w-full">
      <SlideReveal delay={0.04} variant="slide-up" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Dinâmica de Fixação · Pergunta {qIndex + 1} de {QUIZ_QUESTIONS.length}
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mt-1">
            Verificação Rápida
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm font-mono text-slate-600 dark:text-slate-300 tabular-nums">
            Acertos: <strong className="text-sky-600 dark:text-sky-400">{score}</strong> /{' '}
            {QUIZ_QUESTIONS.length}
          </div>
          <button
            type="button"
            onClick={() => {
              setQIndex(0);
              setSelectedOpt(null);
              setScore(0);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reiniciar</span>
          </button>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.12} variant="scale-fade">
        <SlideSwapPanel panelKey={qIndex}>
          <div className="p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
        <h3 className="text-xl lg:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
          {current.question}
        </h3>

        <div className="space-y-3">
          {current.options.map((opt, idx) => {
            const isThisCorrect = idx === current.correctIndex;
            const isThisSelected = idx === selectedOpt;

            let styleClass =
              'bg-white dark:bg-slate-950/80 border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-sky-500';
            if (answered) {
              if (isThisCorrect) {
                styleClass =
                  'bg-emerald-500/15 border-emerald-500 text-emerald-700 dark:text-emerald-300';
              } else if (isThisSelected) {
                styleClass = 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300';
              } else {
                styleClass =
                  'bg-white/60 dark:bg-slate-950/40 border-slate-200 dark:border-slate-800 opacity-60';
              }
            }

            return (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelect(idx)}
                disabled={answered}
                className={`w-full p-4 lg:p-5 rounded-xl border text-left transition-all flex items-center justify-between gap-4 text-base lg:text-lg font-medium ${styleClass}`}
              >
                <span>{opt}</span>
                {answered && isThisCorrect && (
                  <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                )}
                {answered && isThisSelected && !isThisCorrect && (
                  <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div
                className={`text-sm font-bold ${
                  isCorrect
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
              >
                {isCorrect ? 'Resposta correta!' : 'Atenção à norma interna:'}
              </div>
              <p className="text-sm lg:text-base text-slate-600 dark:text-slate-300">
                {current.explanation}
              </p>
            </div>

            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-3 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-500 transition-colors whitespace-nowrap shrink-0"
            >
              {qIndex < QUIZ_QUESTIONS.length - 1 ? 'Próxima Pergunta' : 'Recomeçar Quiz'}
            </button>
          </div>
        )}
          </div>
        </SlideSwapPanel>
      </SlideReveal>
    </div>
  );
};

export const Slide18Support: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-6 space-y-6">
        <div className="flex items-center gap-3 text-sm font-medium text-sky-600 dark:text-sky-400">
          <span>Suporte Técnico de TI</span>
          <span aria-hidden="true">·</span>
          <span>Grupo Evoluções</span>
        </div>

        <h2 className="text-4xl lg:text-6xl font-bold tracking-tight text-slate-900 dark:text-white leading-tight">
          Suporte Técnico CPD
        </h2>

        <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
          Em caso de problemas com equipamentos de TI (computadores, impressoras ou outros
          dispositivos), o usuário deve acionar imediatamente:
        </p>

        <div className="space-y-3">
          <SlideReveal delay={0.12} variant="slide-up">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <Wrench className="w-6 h-6 text-sky-600 dark:text-sky-400 shrink-0" />
              <div>
                <div className="text-lg font-bold text-slate-900 dark:text-white">
                  CPD (Centro de Processamento de Dados)
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  Atendimento direto para incidentes e suporte operacional
                </div>
              </div>
            </div>
          </SlideReveal>

          <SlideReveal delay={0.18} variant="slide-up">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <ShieldCheck className="w-6 h-6 text-sky-600 dark:text-sky-400 shrink-0" />
              <div>
                <div className="text-lg font-bold text-slate-900 dark:text-white">
                  Departamento de TI responsável
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400">
                  Manutenção preventiva, segurança de acesso e infraestrutura
                </div>
              </div>
            </div>
          </SlideReveal>
        </div>

        <div className="flex items-center gap-6 pt-2 text-sm text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-2">
            <Laptop className="w-4 h-4" /> Computadores
          </span>
          <span className="inline-flex items-center gap-2">
            <Printer className="w-4 h-4" /> Impressoras
          </span>
          <span className="inline-flex items-center gap-2">
            <Wrench className="w-4 h-4" /> Dispositivos
          </span>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.16} variant="scale-fade" className="lg:col-span-6">
        <div className="p-7 lg:p-9 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-7">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
            <GrupoEvolucoesLogo />
            <span className="text-xs font-mono text-sky-600 dark:text-sky-400">
              Contato Oficial
            </span>
          </div>

          <div>
            <div className="text-sm text-slate-500 dark:text-slate-400">Encarregado CPD</div>
            <div className="text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white mt-1">
              Wilker José
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-sky-600 dark:text-sky-400 text-sm font-semibold">
                <PhoneCall className="w-4 h-4" />
                <span>Ramal Interno</span>
              </div>
              <div className="text-3xl lg:text-4xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                220
              </div>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-semibold">
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp CPD</span>
              </div>
              <div className="text-xl lg:text-2xl font-bold font-mono text-slate-900 dark:text-white tabular-nums">
                (62) 9 9835-1405
              </div>
            </div>
          </div>

          <div className="text-sm text-slate-500 dark:text-slate-400 text-center pt-1">
            Bem-vindo ao Grupo Evoluções · Soluções Inteligentes
          </div>
        </div>
      </SlideReveal>
    </div>
  );
};
