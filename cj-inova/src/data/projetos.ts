import { Projeto } from "@/lib/types";

export const projetos: Projeto[] = [
  {
    id: "p1",
    nome: "Triagem Inteligente de Citações",
    descricao:
      "Agente de IA que lê citações recebidas por e-mail, classifica prazo, urgência e área, e distribui automaticamente para o responsável correto.",
    dorId: "d1",
    responsavelId: "u2",
    equipeIds: ["u2", "u5", "u7"],
    status: "Em Andamento",
    proximoPasso: "Validar acurácia da classificação com 100 casos reais",
    progresso: 60,
    dataInicio: "2026-03-15",
    prazo: "2026-08-01",
    ferramentaIds: ["f3"],
    aprendizadoIds: ["a2"],
  },
  {
    id: "p2",
    nome: "Calculadora Trabalhista Integrada",
    descricao:
      "Ferramenta que integra dados do sistema de processos para calcular verbas rescisórias e atualizações monetárias automaticamente, eliminando planilhas paralelas.",
    dorId: "d3",
    responsavelId: "u4",
    equipeIds: ["u4", "u5"],
    status: "Em Teste",
    proximoPasso: "Rodar cálculo em paralelo com planilha atual por 30 dias",
    progresso: 80,
    dataInicio: "2026-02-20",
    prazo: "2026-07-15",
    ferramentaIds: ["f9"],
    aprendizadoIds: [],
  },
  {
    id: "p3",
    nome: "BI Jurídico Automatizado",
    descricao:
      "Pipeline que consolida dados de 3 sistemas jurídicos automaticamente em um dashboard único, eliminando a montagem manual mensal de relatórios.",
    dorId: "d5",
    responsavelId: "u5",
    equipeIds: ["u5", "u3"],
    status: "Em Andamento",
    proximoPasso: "Homologar conexão com o terceiro sistema de origem",
    progresso: 45,
    dataInicio: "2026-02-01",
    prazo: "2026-09-01",
    ferramentaIds: ["f6"],
    aprendizadoIds: ["a4"],
  },
  {
    id: "p4",
    nome: "Alertas Automáticos de Andamento Processual",
    descricao:
      "Fluxo de automação que consulta tribunais periodicamente e envia atualizações de andamento diretamente ao cliente por e-mail.",
    dorId: "d8",
    responsavelId: "u2",
    equipeIds: ["u2", "u3"],
    status: "Concluído",
    proximoPasso: "Expandir para clientes do contencioso trabalhista",
    progresso: 100,
    dataInicio: "2025-11-10",
    prazo: "2026-01-30",
    ferramentaIds: ["f11"],
    aprendizadoIds: ["a1", "a6"],
  },
  {
    id: "p5",
    nome: "Biblioteca de Prompts Jurídicos",
    descricao:
      "Repositório central de prompts testados e validados para tarefas jurídicas recorrentes, com categorização por área e caso de uso.",
    dorId: "d12",
    responsavelId: "u5",
    equipeIds: ["u5", "u7", "u1"],
    status: "Ideação",
    proximoPasso: "Mapear os 20 prompts mais usados informalmente pelo time",
    progresso: 20,
    dataInicio: "2026-05-01",
    prazo: "2026-08-30",
    ferramentaIds: ["f1", "f2", "f4"],
    aprendizadoIds: [],
  },
  {
    id: "p6",
    nome: "Checklist Automatizado de Conformidade Contratual",
    descricao:
      "Assistente que verifica presença e adequação de cláusulas padrão (LGPD, confidencialidade, rescisão) em minutas de contrato antes da revisão humana.",
    dorId: "d7",
    responsavelId: "u8",
    equipeIds: ["u8", "u3"],
    status: "Pausado",
    proximoPasso: "Retomar após definição orçamentária do trimestre",
    progresso: 30,
    dataInicio: "2026-04-01",
    prazo: "2026-10-01",
    ferramentaIds: ["f8"],
    aprendizadoIds: [],
  },
];

export function getProjeto(id: string): Projeto | undefined {
  return projetos.find((p) => p.id === id);
}
