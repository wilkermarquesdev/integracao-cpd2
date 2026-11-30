import React, { useState } from 'react';
import {
  Server,
  HardDrive,
  FileText,
  Scale,
  Globe,
  KeyRound,
  UserX,
  ShieldCheck,
  RefreshCw,
  AlertTriangle,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { SlideReveal, SlideSwapPanel } from '../SlideMotion';

export const Slide13FilesAndDocuments: React.FC = () => {
  const [tab, setTab] = useState<'armazenamento' | 'retirada'>('armazenamento');

  return (
    <div className="flex flex-col justify-center h-full space-y-6">
      <SlideReveal delay={0.04} variant="slide-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Normas Internas · Custódia da Informação
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Armazenamento e Retirada de Documentos
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setTab('armazenamento')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              tab === 'armazenamento'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Armazenamento de Arquivos
          </button>
          <button
            type="button"
            onClick={() => setTab('retirada')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              tab === 'retirada'
                ? 'bg-amber-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Retirada de Documentos
          </button>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.12} variant="scale-fade">
        <SlideSwapPanel panelKey={tab}>
          {tab === 'armazenamento' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center gap-3">
              <Server className="w-7 h-7 text-sky-600 dark:text-sky-400" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Armazenamento de Arquivos
              </h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                <p className="text-base lg:text-lg text-slate-800 dark:text-slate-200">
                  Arquivos gerados ou recebidos devem ser salvos{' '}
                  <strong className="text-slate-900 dark:text-white">
                    exclusivamente nos servidores da empresa
                  </strong>
                  .
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30">
                <XCircle className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
                <p className="text-base lg:text-lg text-rose-700 dark:text-rose-300 font-medium">
                  Proibido uso de mídias externas (pen drives, HDs portáteis, cartões de memória,
                  etc.).
                </p>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                <p className="text-base lg:text-lg text-slate-800 dark:text-slate-200">
                  Exceção permitida apenas mediante{' '}
                  <strong className="text-slate-900 dark:text-white">
                    autorização formal da Diretoria
                  </strong>
                  .
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <HardDrive className="w-8 h-8 text-sky-600 dark:text-sky-400" />
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                Por que centralizar no servidor?
              </h4>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Arquivos salvos fora da rede corporativa ficam sem backup automático, vulneráveis a
                perdas físicas e fora do controle de auditoria.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTab('retirada')}
              className="w-full py-3 px-4 rounded-xl bg-sky-600 text-white font-semibold text-sm hover:bg-sky-500 transition-colors"
            >
              Ver Regras de Retirada de Documentos
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
            <div className="flex items-center gap-3">
              <FileText className="w-7 h-7 text-amber-600 dark:text-amber-400" />
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Retirada de Documentos
              </h3>
            </div>

            <p className="text-lg lg:text-xl font-semibold text-slate-900 dark:text-white leading-relaxed">
              Toda retirada de documentos físicos ou digitais da empresa deve ser previamente
              autorizada pela Diretoria.
            </p>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/30">
                <XCircle className="w-6 h-6 text-rose-500 shrink-0 mt-0.5" />
                <span className="text-base lg:text-lg text-rose-700 dark:text-rose-300 font-medium">
                  Proibida sem autorização prévia formal
                </span>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                <ShieldCheck className="w-6 h-6 text-sky-500 shrink-0 mt-0.5" />
                <span className="text-base lg:text-lg text-slate-800 dark:text-slate-200">
                  Medida que garante a confidencialidade e a segurança das informações
                </span>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800">
                <Scale className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                <span className="text-base lg:text-lg text-slate-800 dark:text-slate-200">
                  O descumprimento pode gerar{' '}
                  <strong className="text-slate-900 dark:text-white">
                    medidas disciplinares e responsabilização jurídica
                  </strong>
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <Scale className="w-8 h-8 text-amber-600 dark:text-amber-400" />
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                Proteção Jurídica e Operacional
              </h4>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                Documentos da empresa contêm dados de clientes, contratos e segredos comerciais
                protegidos por sigilo e pela LGPD.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setTab('armazenamento')}
              className="w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-950 font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Voltar para Armazenamento de Arquivos
            </button>
          </div>
        </div>
      )}
        </SlideSwapPanel>
      </SlideReveal>
    </div>
  );
};

export const Slide14InternetAndAccess: React.FC = () => {
  const [section, setSection] = useState<'internet' | 'acesso'>('internet');

  return (
    <div className="flex flex-col justify-center h-full space-y-6">
      <SlideReveal delay={0.04} variant="slide-up" className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Normas Internas · Navegação e Credenciais
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white">
            Uso da Internet e Acesso aos Sistemas
          </h2>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-xl bg-slate-200/80 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setSection('internet')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              section === 'internet'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Uso da Internet
          </button>
          <button
            type="button"
            onClick={() => setSection('acesso')}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
              section === 'acesso'
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Política de Acesso aos Sistemas
          </button>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.12} variant="scale-fade">
        <SlideSwapPanel panelKey={section}>
          {section === 'internet' ? (
        <div className="p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Uso da Internet Corporativa
              </h3>
              <p className="text-base lg:text-lg text-slate-600 dark:text-slate-300 mt-1">
                O acesso à internet corporativa é um recurso de trabalho, destinado exclusivamente ao
                desempenho das atividades profissionais.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                icon: XCircle,
                color: 'text-rose-500',
                title: 'Redes sociais e conteúdos pessoais',
                desc: 'Acesso proibido durante todo o horário de expediente.',
              },
              {
                icon: CheckCircle2,
                color: 'text-emerald-500',
                title: 'Uso restrito à função',
                desc: 'Navegação limitada a sites e ferramentas relacionados às tarefas exercidas.',
              },
              {
                icon: ShieldCheck,
                color: 'text-sky-500',
                title: 'Conformidade obrigatória',
                desc: 'Alinhamento contínuo com as políticas de uso definidas pela empresa.',
              },
              {
                icon: AlertTriangle,
                color: 'text-amber-500',
                title: 'Sanções previstas',
                desc: 'O uso indevido está sujeito às penalidades das normas internas.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 flex items-start gap-3.5"
                >
                  <Icon className={`w-6 h-6 shrink-0 mt-0.5 ${item.color}`} />
                  <div>
                    <div className="text-lg font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </div>
                    <p className="text-sm lg:text-base text-slate-600 dark:text-slate-400 mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-6 lg:p-8 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center">
              <KeyRound className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                Política de Acesso aos Sistemas
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Regras individuais de autenticação e controle de privilégios
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Login individual e intransferível',
                desc: 'Cada colaborador utiliza usuário e senha próprios e pessoais.',
              },
              {
                icon: XCircle,
                title: 'Proibido compartilhar credenciais',
                desc: 'Nunca empreste, anote em local visível ou repasse sua senha.',
              },
              {
                icon: KeyRound,
                title: 'Menor privilégio',
                desc: 'Acesso concedido estritamente conforme o nível de permissão da função.',
              },
              {
                icon: RefreshCw,
                title: 'Troca periódica de senhas',
                desc: 'Atualização regular das credenciais para reduzir riscos de exposição.',
              },
              {
                icon: UserX,
                title: 'Revogação imediata',
                desc: 'Bloqueio instantâneo de todos os acessos no desligamento do colaborador.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-2"
                >
                  <Icon className="w-6 h-6 text-sky-600 dark:text-sky-400" />
                  <div className="text-base lg:text-lg font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
        </SlideSwapPanel>
      </SlideReveal>
    </div>
  );
};

export const Slide15Backups: React.FC = () => {
  const [selectedThreat, setSelectedThreat] = useState<number>(0);

  const threats = [
    {
      name: 'Falhas de Hardware',
      desc: 'Discos rígidos, fontes e servidores podem falhar subitamente sem aviso prévio.',
      mitigation: 'Backups redundantes permitem restaurar o ambiente completo com perda mínima.',
    },
    {
      name: 'Ataques Cibernéticos',
      desc: 'Ransomwares e invasões buscam criptografar ou apagar dados críticos da empresa.',
      mitigation: 'Cópias isoladas e imutáveis garantem recuperação sem pagamento de resgates.',
    },
    {
      name: 'Erros Humanos',
      desc: 'Exclusões acidentais ou sobrescrita de planilhas e documentos importantes.',
      mitigation: 'Versionamento diário recupera rapidamente a versão anterior íntegra.',
    },
    {
      name: 'Desastres Naturais',
      desc: 'Quedas de energia severas, incêndios ou danos físicos às instalações locais.',
      mitigation: 'Replicação em nuvem mantém o ativo informacional salvo fora da unidade.',
    },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center h-full">
      <SlideReveal delay={0.04} variant="slide-up" className="lg:col-span-6 space-y-5">
        <div className="space-y-2">
          <div className="text-sm font-medium text-sky-600 dark:text-sky-400">
            Backups e Manutenções · Continuidade Operacional
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight">
            A Essencialidade dos Backups de Dados
          </h2>
        </div>

        <p className="text-lg lg:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
          A informação é um dos ativos mais valiosos do{' '}
          <strong className="text-slate-900 dark:text-white">Grupo Evoluções</strong> — essencial
          para decisões estratégicas, otimização de processos e conformidade legal.
        </p>

        <div className="space-y-3">
          <SlideReveal delay={0.12} variant="slide-up">
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <ShieldCheck className="w-6 h-6 text-emerald-500 shrink-0" />
              <span className="text-base lg:text-lg font-medium text-slate-800 dark:text-slate-200">
                Backups garantem integridade e disponibilidade dos dados
              </span>
            </div>
          </SlideReveal>
          <SlideReveal delay={0.18} variant="slide-up">
            <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <RefreshCw className="w-6 h-6 text-sky-500 shrink-0" />
              <span className="text-base lg:text-lg font-medium text-slate-800 dark:text-slate-200">
                Asseguram a continuidade dos negócios mesmo diante de eventos adversos
              </span>
            </div>
          </SlideReveal>
        </div>
      </SlideReveal>

      <SlideReveal delay={0.14} variant="scale-fade" className="lg:col-span-6">
        <div className="p-6 lg:p-7 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-5">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Matriz de Proteção · Selecione um cenário de risco
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-0.5">
              Proteção Contra Eventos Adversos
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {threats.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setSelectedThreat(idx)}
                className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-all ${
                  selectedThreat === idx
                    ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                    : 'bg-white dark:bg-slate-950/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:border-sky-500/50'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          <SlideSwapPanel panelKey={selectedThreat}>
            <div className="p-5 rounded-xl bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 space-y-3">
              <div>
                <div className="text-xs font-semibold text-amber-600 dark:text-amber-400">
                  Cenário de Risco
                </div>
                <p className="text-sm lg:text-base text-slate-700 dark:text-slate-300 mt-1">
                  {threats[selectedThreat].desc}
                </p>
              </div>
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                <div className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  Resposta do Backup CPD
                </div>
                <p className="text-sm lg:text-base text-slate-900 dark:text-white font-medium mt-1">
                  {threats[selectedThreat].mitigation}
                </p>
              </div>
            </div>
          </SlideSwapPanel>
        </div>
      </SlideReveal>
    </div>
  );
};
