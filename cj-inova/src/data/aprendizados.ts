import { Aprendizado } from "@/lib/types";

export const aprendizados: Aprendizado[] = [
  {
    id: "a1",
    data: "2026-01-30",
    origem: "Retrospectiva do projeto Alertas Automáticos",
    resumo:
      "Automações que tocam o cliente diretamente precisam de um período de operação assistida antes do lançamento total, para calibrar tom e frequência das mensagens.",
    aplicacaoPratica:
      "Todo novo fluxo voltado ao cliente passa por 15 dias de operação assistida com revisão humana antes de ir 100% automático.",
    tags: ["automação", "cliente", "processo"],
    autorId: "u2",
    projetoRelacionadoId: "p4",
  },
  {
    id: "a2",
    data: "2026-04-10",
    origem: "Testes do Classificador de Citações",
    resumo:
      "Modelos de classificação erram mais em citações com formatação de digitalização ruim (OCR). Vale a pena investir em pré-processamento de imagem antes de otimizar o modelo em si.",
    aplicacaoPratica:
      "Adicionar etapa de melhoria de OCR no pipeline antes da classificação, reduzindo erros em 18% nos testes internos.",
    tags: ["ia", "ocr", "qualidade"],
    autorId: "u5",
    projetoRelacionadoId: "p1",
  },
  {
    id: "a3",
    data: "2026-03-22",
    origem: "Congresso Legal Innovation Summit 2026",
    resumo:
      "Escritórios de ponta estão criando 'squads de dor' multidisciplinares em vez de comitês de inovação centralizados, acelerando o ciclo de validação.",
    aplicacaoPratica:
      "Avaliar formação de squads temporários por área para validar dores prioritárias antes de virar projeto formal.",
    tags: ["metodologia", "gestão", "benchmarking"],
    autorId: "u1",
  },
  {
    id: "a4",
    data: "2026-05-18",
    origem: "Implementação do BI Jurídico",
    resumo:
      "Integrar sistemas legados sem API exige negociar acesso a banco de dados read-only com o time de TI com bastante antecedência — isso, e não o desenvolvimento em si, foi o principal gargalo de prazo.",
    aplicacaoPratica:
      "Mapear e solicitar acessos de integração já na fase de ideação do projeto, não na fase de execução.",
    tags: ["dados", "ti", "planejamento"],
    autorId: "u5",
    projetoRelacionadoId: "p3",
  },
  {
    id: "a5",
    data: "2026-02-14",
    origem: "Curso interno de Prompt Engineering Jurídico",
    resumo:
      "Prompts que pedem para a IA 'agir como advogado especialista em X e listar riscos antes da resposta final' reduzem alucinação em respostas jurídicas complexas.",
    aplicacaoPratica:
      "Padronizar essa estrutura de prompt (persona + riscos primeiro) nos templates da Biblioteca de Prompts Jurídicos.",
    tags: ["ia", "prompt engineering", "qualidade"],
    autorId: "u7",
  },
  {
    id: "a6",
    data: "2025-12-20",
    origem: "Feedback direto de cliente estratégico",
    resumo:
      "Clientes valorizam mais a frequência previsível de atualização do que a velocidade máxima — preferem saber exatamente quando vão receber notícia do processo.",
    aplicacaoPratica:
      "Definir SLA de comunicação fixo (ex: toda sexta-feira) em vez de notificação em tempo real para atualizações de rotina.",
    tags: ["cliente", "comunicação", "produto"],
    autorId: "u2",
    projetoRelacionadoId: "p4",
  },
  {
    id: "a7",
    data: "2026-06-01",
    origem: "Piloto da Calculadora Trabalhista",
    resumo:
      "Rodar o novo cálculo em paralelo com a planilha antiga (sem substituí-la ainda) deu segurança ao time para confiar na ferramenta antes da virada oficial.",
    aplicacaoPratica:
      "Adotar 'paralelismo assistido' como etapa padrão de validação em qualquer projeto que substitua uma planilha crítica.",
    tags: ["metodologia", "validação", "trabalhista"],
    autorId: "u4",
    projetoRelacionadoId: "p2",
  },
];

export function getAprendizado(id: string): Aprendizado | undefined {
  return aprendizados.find((a) => a.id === id);
}
