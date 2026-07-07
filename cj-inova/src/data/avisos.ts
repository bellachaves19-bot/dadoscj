import { Aviso } from "@/lib/types";

export const avisos: Aviso[] = [
  {
    id: "av1",
    titulo: "Novo ciclo de submissão de dores está aberto",
    mensagem:
      "Até 31/07, qualquer colaborador pode registrar uma nova dor no Banco de Dores. As mais votadas entram na priorização do próximo trimestre.",
    tipo: "info",
    data: "2026-07-01",
    autorId: "u1",
  },
  {
    id: "av2",
    titulo: "Projeto Alertas Automáticos atingiu NPS 9",
    mensagem:
      "O projeto nascido da dor de comunicação tardia com clientes foi concluído e elevou o NPS do cliente-piloto de 6 para 9. Parabéns ao time!",
    tipo: "conquista",
    data: "2026-06-28",
    autorId: "u2",
  },
  {
    id: "av3",
    titulo: "Atenção: prazo da entrevista com a diretoria sobre risco tributário",
    mensagem:
      "A entrevista de validação da dor de risco tributário precisa ser concluída até 10/06 para não atrasar a priorização do trimestre.",
    tipo: "urgente",
    data: "2026-06-05",
    autorId: "u1",
  },
];

export function getAviso(id: string): Aviso | undefined {
  return avisos.find((a) => a.id === id);
}
