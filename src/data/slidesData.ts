export type ChapterId =
  | 'apresentacao'
  | 'seguranca'
  | 'normas'
  | 'comunicacao'
  | 'ferramentas';

export interface SlideMeta {
  id: number;
  slug: string;
  chapterId: ChapterId;
  chapterLabel: string;
  title: string;
  subtitle: string;
}

export const CHAPTERS: { id: ChapterId; label: string; firstSlideIndex: number }[] = [
  { id: 'apresentacao', label: 'Apresentação', firstSlideIndex: 0 },
  { id: 'seguranca', label: 'Segurança e CIA', firstSlideIndex: 2 },
  { id: 'normas', label: 'Normas e Dados', firstSlideIndex: 9 },
  { id: 'comunicacao', label: 'Comunicação', firstSlideIndex: 10 },
  { id: 'ferramentas', label: 'Ferramentas e Suporte', firstSlideIndex: 15 },
];

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: 'boas-vindas',
    chapterId: 'apresentacao',
    chapterLabel: 'Apresentação',
    title: 'Integração CPD 2.0',
    subtitle: 'Wilker José · Encarregado de CPD',
  },
  {
    id: 2,
    slug: 'seguranca-capa',
    chapterId: 'apresentacao',
    chapterLabel: 'Segurança da Informação',
    title: 'Segurança da Informação',
    subtitle: 'Proteção de Dados · Privacidade · Resiliência Cibernética',
  },
  {
    id: 3,
    slug: 'o-que-e-seguranca',
    chapterId: 'seguranca',
    chapterLabel: 'Fundamentos',
    title: 'O que é Segurança da Informação?',
    subtitle: 'Estratégia contínua para proteger os ativos da empresa',
  },
  {
    id: 4,
    slug: 'importancia-seguranca',
    chapterId: 'seguranca',
    chapterLabel: 'Fundamentos',
    title: 'Por que a Segurança é Importante?',
    subtitle: 'Quatro pilares que sustentam o negócio e a conformidade legal',
  },
  {
    id: 5,
    slug: 'triade-cia',
    chapterId: 'seguranca',
    chapterLabel: 'Tríade CIA',
    title: 'Triângulo da Segurança da Informação',
    subtitle: 'Explore os três pilares da Tríade CIA',
  },
  {
    id: 6,
    slug: 'confidencialidade',
    chapterId: 'seguranca',
    chapterLabel: 'Tríade CIA · Pilar 1',
    title: 'Confidencialidade',
    subtitle: 'Acesso restrito exclusivamente a pessoas autorizadas',
  },
  {
    id: 7,
    slug: 'integridade',
    chapterId: 'seguranca',
    chapterLabel: 'Tríade CIA · Pilar 2',
    title: 'Integridade',
    subtitle: 'Informação exata, consistente e protegida contra alterações indevidas',
  },
  {
    id: 8,
    slug: 'disponibilidade',
    chapterId: 'seguranca',
    chapterLabel: 'Tríade CIA · Pilar 3',
    title: 'Disponibilidade',
    subtitle: 'Sistemas e dados acessíveis sempre que necessários',
  },
  {
    id: 9,
    slug: 'medidas-seguranca',
    chapterId: 'seguranca',
    chapterLabel: 'Defesa Prática',
    title: 'Medidas de Segurança',
    subtitle: 'Ações práticas e indicadores reais sobre senhas e credenciais',
  },
  {
    id: 10,
    slug: 'uso-equipamentos',
    chapterId: 'normas',
    chapterLabel: 'Normas Internas',
    title: 'Uso Correto dos Equipamentos',
    subtitle: 'Diretrizes de uso dos computadores corporativos e sanções',
  },
  {
    id: 11,
    slug: 'comunicacao-radio',
    chapterId: 'comunicacao',
    chapterLabel: 'Comunicação Corporativa',
    title: 'Canais de Comunicação e Rádio',
    subtitle: 'Rádio, Celular e Ramal · Boas práticas do Rádio Comunicador',
  },
  {
    id: 12,
    slug: 'celular-whatsapp',
    chapterId: 'comunicacao',
    chapterLabel: 'Comunicação Corporativa',
    title: 'Celular, Ramal e WhatsApp',
    subtitle: 'Conduta no atendimento interno e externo a clientes',
  },
  {
    id: 13,
    slug: 'arquivos-documentos',
    chapterId: 'normas',
    chapterLabel: 'Normas Internas',
    title: 'Armazenamento e Retirada de Documentos',
    subtitle: 'Uso exclusivo de servidores e controle rigoroso de mídias e arquivos',
  },
  {
    id: 14,
    slug: 'internet-acessos',
    chapterId: 'normas',
    chapterLabel: 'Normas Internas',
    title: 'Uso da Internet e Acesso aos Sistemas',
    subtitle: 'Navegação corporativa e política de credenciais individuais',
  },
  {
    id: 15,
    slug: 'backups-manutencoes',
    chapterId: 'normas',
    chapterLabel: 'Continuidade',
    title: 'Backups e Manutenções',
    subtitle: 'A essencialidade dos backups para proteger o ativo mais valioso da empresa',
  },
  {
    id: 16,
    slug: 'ferramentas-reuniao',
    chapterId: 'ferramentas',
    chapterLabel: 'Ferramentas Corporativas',
    title: 'Google Meet e OBS Studio',
    subtitle: 'Videoconferências e guia prático de gravação de reuniões',
  },
  {
    id: 17,
    slug: 'quiz-integracao',
    chapterId: 'ferramentas',
    chapterLabel: 'Fixação',
    title: 'Verificação Rápida de Integração',
    subtitle: 'Teste interativo para validação das normas com a equipe',
  },
  {
    id: 18,
    slug: 'suporte-cpd',
    chapterId: 'ferramentas',
    chapterLabel: 'Atendimento e Suporte',
    title: 'Suporte Técnico CPD',
    subtitle: 'Canais oficiais de atendimento e acionamento imediato',
  },
];
