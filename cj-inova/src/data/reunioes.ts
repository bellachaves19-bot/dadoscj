import { Reuniao } from "@/lib/types";

export const reunioes: Reuniao[] = [
  {
    id: "m1",
    titulo: "Comitê de Inovação — Revisão Mensal",
    data: "2026-07-10",
    horario: "10:00",
    local: "Sala Virtual — Teams",
    participanteIds: ["u1", "u2", "u3", "u5", "u8"],
    pauta: [
      "Status dos projetos em andamento",
      "Novas dores registradas no mês",
      "Priorização do próximo trimestre",
    ],
    ata: "",
    pendencias: [],
  },
  {
    id: "m2",
    titulo: "Kickoff — Biblioteca de Prompts Jurídicos",
    data: "2026-07-14",
    horario: "14:30",
    local: "Sala 3B",
    participanteIds: ["u1", "u5", "u7"],
    pauta: [
      "Alinhar escopo do projeto p5",
      "Definir critérios de categorização",
      "Levantar prompts existentes por área",
    ],
    ata: "",
    pendencias: [],
    projetoRelacionadoId: "p5",
  },
  {
    id: "m3",
    titulo: "Comitê de Inovação — Revisão Mensal (Junho)",
    data: "2026-06-12",
    horario: "10:00",
    local: "Sala Virtual — Teams",
    participanteIds: ["u1", "u2", "u3", "u4", "u5", "u6", "u8"],
    pauta: [
      "Status dos projetos em andamento",
      "Resultado do piloto da Calculadora Trabalhista",
      "Novas dores registradas no mês",
    ],
    ata: "Beatriz abriu a reunião apresentando o painel geral de dores e projetos. Thiago relatou que o piloto da Calculadora Trabalhista está com 80% de progresso e resultados de teste positivos, com apenas 2 divergências residuais frente à planilha manual, ambas já mapeadas. Juliana apresentou o avanço do BI Jurídico Automatizado, destacando o gargalo de acesso ao terceiro sistema de origem — a integração segue pendente de liberação da TI. Rafael atualizou sobre a Triagem Inteligente de Citações, com acurácia de classificação em 87% nos testes internos, abaixo da meta de 95% definida para o lançamento. Ficou definido que o time vai focar as próximas duas semanas em melhorar a etapa de OCR antes de nova rodada de testes. Marcos apresentou a dor 'Falta de visibilidade sobre risco tributário por tese', recém-registrada a pedido da diretoria, e o grupo concordou em priorizar o entendimento aprofundado dessa dor no próximo ciclo.",
    pendencias: [
      {
        id: "pd1",
        descricao: "Solicitar formalmente acesso read-only ao terceiro sistema junto à TI",
        responsavelId: "u5",
        prazo: "2026-06-20",
        status: "Concluída",
      },
      {
        id: "pd2",
        descricao: "Melhorar etapa de pré-processamento OCR do classificador de citações",
        responsavelId: "u5",
        prazo: "2026-06-30",
        status: "Concluída",
      },
      {
        id: "pd3",
        descricao: "Estruturar entendimento aprofundado da dor de risco tributário",
        responsavelId: "u6",
        prazo: "2026-07-15",
        status: "Em andamento",
      },
    ],
  },
  {
    id: "m4",
    titulo: "Entendimento de Dor — Risco Tributário por Tese",
    data: "2026-05-28",
    horario: "11:00",
    local: "Sala Virtual — Teams",
    participanteIds: ["u1", "u6", "u5"],
    pauta: [
      "Entender a origem do pedido da diretoria",
      "Mapear fontes de dados de exposição financeira",
      "Definir formato inicial do painel",
    ],
    ata: "Marcos explicou que o pedido da diretoria surgiu após dificuldade em priorizar recursos para duas teses tributárias concorrentes na última reunião trimestral. Juliana levantou que os dados de exposição financeira hoje estão espalhados entre o sistema de processos e planilhas de contabilidade, sem cruzamento automático. Ficou combinado que o próximo passo é uma entrevista com a diretoria para validar quais indicadores são realmente críticos antes de desenhar qualquer solução técnica — reforçando a metodologia de nos apaixonarmos pela dor antes da solução.",
    pendencias: [
      {
        id: "pd4",
        descricao: "Agendar entrevista de validação com a diretoria",
        responsavelId: "u1",
        prazo: "2026-06-10",
        status: "Concluída",
      },
      {
        id: "pd5",
        descricao: "Mapear todas as fontes de dados de exposição financeira",
        responsavelId: "u5",
        prazo: "2026-07-01",
        status: "Em andamento",
      },
    ],
  },
  {
    id: "m5",
    titulo: "Retrospectiva — Alertas Automáticos de Andamento",
    data: "2026-01-30",
    horario: "15:00",
    local: "Sala 2A",
    participanteIds: ["u1", "u2", "u3"],
    pauta: [
      "Avaliar resultados do projeto concluído",
      "Registrar aprendizados",
      "Decidir sobre expansão para outras áreas",
    ],
    ata: "Rafael apresentou os resultados finais do projeto: NPS do cliente-piloto subiu de 6 para 9 após a automação de alertas. O grupo discutiu o principal aprendizado do projeto — a necessidade de um período de operação assistida antes de qualquer automação que toque o cliente diretamente — e decidiu formalizá-lo como prática padrão. Camila sugeriu expandir a automação para clientes do contencioso trabalhista no próximo trimestre.",
    pendencias: [
      {
        id: "pd6",
        descricao: "Formalizar prática de 'operação assistida' no guia interno de projetos",
        responsavelId: "u2",
        prazo: "2026-02-15",
        status: "Concluída",
      },
      {
        id: "pd7",
        descricao: "Avaliar viabilidade de expansão para o Trabalhista",
        responsavelId: "u3",
        prazo: "2026-03-01",
        status: "Concluída",
      },
    ],
    projetoRelacionadoId: "p4",
  },
];

export function getReuniao(id: string): Reuniao | undefined {
  return reunioes.find((r) => r.id === id);
}
