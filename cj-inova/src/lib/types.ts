export interface Usuario {
  id: string;
  nome: string;
  cargo: string;
  area: string;
  iniciais: string;
  corAvatar: string;
}

export type ImpactoDor = "Baixo" | "Médio" | "Alto" | "Crítico";
export type FrequenciaDor = "Rara" | "Ocasional" | "Frequente" | "Constante";
export type StatusDor =
  | "Nova"
  | "Em análise"
  | "Validada"
  | "Em projeto"
  | "Resolvida"
  | "Descartada";

export interface Dor {
  id: string;
  titulo: string;
  descricao: string;
  processo: string;
  area: string;
  impacto: ImpactoDor;
  frequencia: FrequenciaDor;
  status: StatusDor;
  responsavelId: string;
  origem: string;
  dataRegistro: string;
  evidencias: string[];
  projetoId?: string;
}

export type StatusProjeto =
  | "Ideação"
  | "Em Andamento"
  | "Em Teste"
  | "Concluído"
  | "Pausado";

export interface Projeto {
  id: string;
  nome: string;
  descricao: string;
  dorId: string;
  responsavelId: string;
  equipeIds: string[];
  status: StatusProjeto;
  proximoPasso: string;
  progresso: number;
  dataInicio: string;
  prazo: string;
  ferramentaIds: string[];
  aprendizadoIds: string[];
}

export type CategoriaFerramenta =
  | "GPTs"
  | "Prompts"
  | "Agentes"
  | "Fluxos"
  | "Templates";

export interface Ferramenta {
  id: string;
  nome: string;
  categoria: CategoriaFerramenta;
  descricao: string;
  autorId: string;
  tags: string[];
  usos: number;
  atualizadoEm: string;
  projetoOrigemId?: string;
  favorito: boolean;
}

export interface Aprendizado {
  id: string;
  data: string;
  origem: string;
  resumo: string;
  aplicacaoPratica: string;
  tags: string[];
  autorId: string;
  projetoRelacionadoId?: string;
}

export type CategoriaRadar =
  | "IA Generativa"
  | "LegalTech"
  | "Automação"
  | "Regulatório"
  | "Mercado";
export type RelevanciaRadar = "Baixa" | "Média" | "Alta";
export type StatusRadar = "Novo" | "Em avaliação" | "Adotado" | "Descartado";

export interface RadarItem {
  id: string;
  titulo: string;
  categoria: CategoriaRadar;
  fonte: string;
  data: string;
  resumo: string;
  relevancia: RelevanciaRadar;
  status: StatusRadar;
}

export type StatusPendencia = "Pendente" | "Em andamento" | "Concluída";

export interface Pendencia {
  id: string;
  descricao: string;
  responsavelId: string;
  prazo: string;
  status: StatusPendencia;
}

export interface Reuniao {
  id: string;
  titulo: string;
  data: string;
  horario: string;
  local: string;
  participanteIds: string[];
  pauta: string[];
  ata: string;
  pendencias: Pendencia[];
  projetoRelacionadoId?: string;
}

export type TipoAviso = "info" | "urgente" | "conquista";

export interface Aviso {
  id: string;
  titulo: string;
  mensagem: string;
  tipo: TipoAviso;
  data: string;
  autorId: string;
}
