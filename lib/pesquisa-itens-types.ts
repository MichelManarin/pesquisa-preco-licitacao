export type OrigemCorrespondencia = "ia" | "manual"

export type CaracteristicaItem = {
  label: string
  valor: string
}

export type CorrespondenciaItem = {
  catalogoItemId: string
  origem: OrigemCorrespondencia
  confianca?: number
}

export type ItemPesquisa = {
  id: string
  pesquisaId: string
  descricao: string
  unidade: string
  caracteristicas: CaracteristicaItem[]
  caracteristicasResumo: string
  correspondencia: CorrespondenciaItem | null
  /** ID da melhor sugestão da IA no catálogo (para reverter / destacar no modal) */
  sugestaoIaCatalogoId: string | null
}

export type FiltroStatusCorrespondencia =
  | "todos"
  | "ia"
  | "manual"
  | "pendente"
