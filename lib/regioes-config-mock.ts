/** UFs habilitadas para pesquisa — substituir por API / persistência */
export const REGIOES_SELECIONADAS_MOCK = [
  "SP",
  "MG",
  "RJ",
  "PR",
  "RS",
  "SC",
] as const

export function formatarRegioesResumo(ufs: readonly string[], maxVisiveis = 4) {
  if (ufs.length === 0) return "Nenhum estado"
  if (ufs.length <= maxVisiveis) return ufs.join(", ")
  const visiveis = ufs.slice(0, maxVisiveis)
  return `${visiveis.join(", ")} +${ufs.length - maxVisiveis}`
}
