/** Plano atual do usuário — substituir por dados reais (API/sessão) quando disponível. */
export const CURRENT_PLAN = {
  id: "free",
  name: "Gratuito",
  description: "Até 10 pesquisas por mês",
  maxPesquisasMes: 10,
  pesquisasUsadasMes: 3,
} as const
