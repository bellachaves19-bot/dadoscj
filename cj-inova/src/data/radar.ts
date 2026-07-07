import { RadarItem } from "@/lib/types";

export const radarItens: RadarItem[] = [
  {
    id: "r1",
    titulo: "Tribunais avançam na integração de IA para triagem processual",
    categoria: "Regulatório",
    fonte: "CNJ",
    data: "2026-06-20",
    resumo:
      "Novo normativo do CNJ regulamenta o uso de IA para triagem inicial de processos em tribunais, exigindo transparência sobre critérios de classificação.",
    relevancia: "Alta",
    status: "Em avaliação",
  },
  {
    id: "r2",
    titulo: "Modelos de raciocínio jurídico ganham tração em legaltechs",
    categoria: "IA Generativa",
    fonte: "Legal Design Weekly",
    data: "2026-06-15",
    resumo:
      "Startups jurídicas estão adotando modelos com cadeia de raciocínio explícita para justificar pareceres, aumentando confiança de advogados na revisão.",
    relevancia: "Alta",
    status: "Novo",
  },
  {
    id: "r3",
    titulo: "Escritórios adotam 'agentes paralegais' para tarefas repetitivas",
    categoria: "Automação",
    fonte: "Legal Ops Report",
    data: "2026-06-08",
    resumo:
      "Pesquisa com 200 escritórios mostra que 61% já usam agentes de IA para tarefas administrativas como protocolo e organização documental.",
    relevancia: "Média",
    status: "Adotado",
  },
  {
    id: "r4",
    titulo: "Novo player de assinatura eletrônica com verificação por IA",
    categoria: "LegalTech",
    fonte: "TechCrunch",
    data: "2026-05-30",
    resumo:
      "Ferramenta promete detectar inconsistências em contratos automaticamente durante o fluxo de assinatura eletrônica.",
    relevancia: "Baixa",
    status: "Novo",
  },
  {
    id: "r5",
    titulo: "Regulação de proteção de dados ganha novo capítulo sobre IA",
    categoria: "Regulatório",
    fonte: "ANPD",
    data: "2026-05-22",
    resumo:
      "ANPD publica orientação sobre uso de dados pessoais em treinamento de modelos de IA por empresas de médio e grande porte.",
    relevancia: "Alta",
    status: "Em avaliação",
  },
  {
    id: "r6",
    titulo: "Mercado jurídico corporativo cresce investimento em legal ops",
    categoria: "Mercado",
    fonte: "Valor Econômico",
    data: "2026-05-10",
    resumo:
      "Departamentos jurídicos internos aumentaram em 34% o orçamento destinado a áreas de operações jurídicas e inovação em 2026.",
    relevancia: "Média",
    status: "Novo",
  },
  {
    id: "r7",
    titulo: "Ferramenta de contratos inteligentes integra blockchain a NFe jurídica",
    categoria: "LegalTech",
    fonte: "Jota Info",
    data: "2026-04-28",
    resumo:
      "Solução combina contratos inteligentes e registro em blockchain para automatizar cobranças com força executiva.",
    relevancia: "Baixa",
    status: "Descartado",
  },
  {
    id: "r8",
    titulo: "IA generativa multimodal passa a interpretar provas em vídeo",
    categoria: "IA Generativa",
    fonte: "MIT Technology Review",
    data: "2026-04-12",
    resumo:
      "Novos modelos multimodais conseguem transcrever, resumir e indexar provas em áudio e vídeo automaticamente, com potencial para organização de provas em audiências.",
    relevancia: "Alta",
    status: "Em avaliação",
  },
];

export function getRadarItem(id: string): RadarItem | undefined {
  return radarItens.find((r) => r.id === id);
}
