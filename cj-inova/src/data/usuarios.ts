import { Usuario } from "@/lib/types";

export const usuarios: Usuario[] = [
  {
    id: "u1",
    nome: "Beatriz Chaves",
    cargo: "Coordenadora de Inovação",
    area: "Controladoria Jurídica",
    iniciais: "BC",
    corAvatar: "bg-violet-500",
  },
  {
    id: "u2",
    nome: "Rafael Nogueira",
    cargo: "Advogado Sênior",
    area: "Contencioso Cível",
    iniciais: "RN",
    corAvatar: "bg-blue-500",
  },
  {
    id: "u3",
    nome: "Camila Duarte",
    cargo: "Analista de Processos",
    area: "Controladoria Jurídica",
    iniciais: "CD",
    corAvatar: "bg-emerald-500",
  },
  {
    id: "u4",
    nome: "Thiago Almeida",
    cargo: "Advogado Pleno",
    area: "Trabalhista",
    iniciais: "TA",
    corAvatar: "bg-amber-500",
  },
  {
    id: "u5",
    nome: "Juliana Prado",
    cargo: "Analista de Dados",
    area: "Controladoria Jurídica",
    iniciais: "JP",
    corAvatar: "bg-rose-500",
  },
  {
    id: "u6",
    nome: "Marcos Vinícius",
    cargo: "Advogado Sênior",
    area: "Tributário",
    iniciais: "MV",
    corAvatar: "bg-cyan-500",
  },
  {
    id: "u7",
    nome: "Larissa Ferreira",
    cargo: "Estagiária de Inovação",
    area: "Controladoria Jurídica",
    iniciais: "LF",
    corAvatar: "bg-fuchsia-500",
  },
  {
    id: "u8",
    nome: "Eduardo Lima",
    cargo: "Gerente Jurídico",
    area: "Societário",
    iniciais: "EL",
    corAvatar: "bg-orange-500",
  },
];

export function getUsuario(id: string): Usuario | undefined {
  return usuarios.find((u) => u.id === id);
}
