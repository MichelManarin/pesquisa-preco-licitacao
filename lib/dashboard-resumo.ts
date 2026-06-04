/** Dados de resumo — substituir por resposta da API */
export const DASHBOARD_RESUMO = {
  pesquisasAtivas: 3,
  itensTotal: 500,
  sugestoesEncontradas: 340,
} as const

export function percentualSugestoes(
  sugestoes: number,
  total: number
): number {
  if (total <= 0) return 0
  return Math.round((sugestoes / total) * 100)
}
