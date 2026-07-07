import { Ferramenta } from "@/lib/types";

export const ferramentas: Ferramenta[] = [
  {
    id: "f1",
    nome: "Redator de Contestações",
    categoria: "GPTs",
    descricao:
      "GPT customizado treinado com os principais modelos de contestação do escritório para gerar minutas iniciais a partir de um resumo do caso.",
    autorId: "u3",
    tags: ["contencioso", "peças", "redação"],
    usos: 214,
    atualizadoEm: "2026-06-02",
    favorito: true,
  },
  {
    id: "f2",
    nome: "Analista de Contratos LGPD",
    categoria: "GPTs",
    descricao:
      "Assistente que lê um contrato e aponta cláusulas ausentes ou inadequadas relacionadas à LGPD.",
    autorId: "u8",
    tags: ["societário", "lgpd", "compliance"],
    usos: 132,
    atualizadoEm: "2026-05-20",
    favorito: false,
  },
  {
    id: "f3",
    nome: "Classificador de Citações",
    categoria: "Agentes",
    descricao:
      "Agente que monitora a caixa de e-mail de citações, extrai prazo e urgência, e distribui automaticamente para o responsável.",
    autorId: "u5",
    tags: ["automação", "prazos", "triagem"],
    usos: 58,
    atualizadoEm: "2026-06-10",
    projetoOrigemId: "p1",
    favorito: true,
  },
  {
    id: "f4",
    nome: "Prompt: Resumo executivo de decisão judicial",
    categoria: "Prompts",
    descricao:
      "Prompt validado que transforma uma decisão judicial extensa em um resumo executivo de até 5 tópicos para o cliente.",
    autorId: "u2",
    tags: ["resumo", "cliente", "produtividade"],
    usos: 341,
    atualizadoEm: "2026-06-15",
    favorito: true,
  },
  {
    id: "f5",
    nome: "Prompt: Tese tributária comparativa",
    categoria: "Prompts",
    descricao:
      "Compara duas teses tributárias apontando riscos, precedentes favoráveis e contrários.",
    autorId: "u6",
    tags: ["tributário", "pesquisa", "tese"],
    usos: 97,
    atualizadoEm: "2026-04-28",
    favorito: false,
  },
  {
    id: "f6",
    nome: "Pipeline de Consolidação de Indicadores",
    categoria: "Fluxos",
    descricao:
      "Fluxo automatizado que extrai dados de 3 sistemas jurídicos, padroniza e consolida em uma base única para BI.",
    autorId: "u5",
    tags: ["bi", "dados", "automação"],
    usos: 12,
    atualizadoEm: "2026-06-01",
    projetoOrigemId: "p3",
    favorito: false,
  },
  {
    id: "f7",
    nome: "Template: Ata de Reunião de Inovação",
    categoria: "Templates",
    descricao:
      "Modelo padrão para registrar pauta, decisões e pendências das reuniões do time de inovação.",
    autorId: "u1",
    tags: ["reunião", "governança"],
    usos: 76,
    atualizadoEm: "2026-05-10",
    favorito: true,
  },
  {
    id: "f8",
    nome: "Agente Revisor de Cláusulas Padrão",
    categoria: "Agentes",
    descricao:
      "Verifica automaticamente a presença de cláusulas obrigatórias (confidencialidade, LGPD, rescisão) em minutas de contrato.",
    autorId: "u8",
    tags: ["societário", "compliance", "contratos"],
    usos: 21,
    atualizadoEm: "2026-05-25",
    projetoOrigemId: "p6",
    favorito: false,
  },
  {
    id: "f9",
    nome: "Calculadora de Verbas Rescisórias",
    categoria: "Fluxos",
    descricao:
      "Fluxo que integra dados processuais e calcula automaticamente verbas rescisórias e atualização monetária.",
    autorId: "u4",
    tags: ["trabalhista", "cálculo", "automação"],
    usos: 45,
    atualizadoEm: "2026-06-12",
    projetoOrigemId: "p2",
    favorito: true,
  },
  {
    id: "f10",
    nome: "Template: Formulário de Submissão de Dores",
    categoria: "Templates",
    descricao:
      "Formulário estruturado para qualquer colaborador registrar uma dor validada no Banco de Dores.",
    autorId: "u1",
    tags: ["metodologia", "descoberta"],
    usos: 89,
    atualizadoEm: "2026-03-01",
    favorito: false,
  },
  {
    id: "f11",
    nome: "Monitor de Andamento Processual",
    categoria: "Agentes",
    descricao:
      "Agente que consulta tribunais periodicamente e dispara e-mail automático ao cliente quando há novo andamento.",
    autorId: "u2",
    tags: ["cliente", "automação", "contencioso"],
    usos: 163,
    atualizadoEm: "2026-06-05",
    projetoOrigemId: "p4",
    favorito: true,
  },
  {
    id: "f12",
    nome: "Prompt: Checklist de due diligence",
    categoria: "Prompts",
    descricao:
      "Gera um checklist de due diligence societária a partir do tipo de operação informado.",
    autorId: "u8",
    tags: ["societário", "m&a", "checklist"],
    usos: 54,
    atualizadoEm: "2026-04-15",
    favorito: false,
  },
];

export function getFerramenta(id: string): Ferramenta | undefined {
  return ferramentas.find((f) => f.id === id);
}
