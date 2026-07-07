import { format, formatDistanceToNow, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";

export function formatDate(iso: string, pattern = "dd MMM yyyy") {
  return format(parseISO(iso), pattern, { locale: ptBR });
}

export function formatRelativeDate(iso: string) {
  return formatDistanceToNow(parseISO(iso), { locale: ptBR, addSuffix: true });
}
