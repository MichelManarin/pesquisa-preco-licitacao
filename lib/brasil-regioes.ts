export type EstadoBr = {
  uf: string
  nome: string
}

export type RegiaoBr = {
  id: string
  nome: string
  estados: EstadoBr[]
}

export const REGIOES_BRASIL: RegiaoBr[] = [
  {
    id: "norte",
    nome: "Norte",
    estados: [
      { uf: "AC", nome: "Acre" },
      { uf: "AP", nome: "Amapá" },
      { uf: "AM", nome: "Amazonas" },
      { uf: "PA", nome: "Pará" },
      { uf: "RO", nome: "Rondônia" },
      { uf: "RR", nome: "Roraima" },
      { uf: "TO", nome: "Tocantins" },
    ],
  },
  {
    id: "nordeste",
    nome: "Nordeste",
    estados: [
      { uf: "AL", nome: "Alagoas" },
      { uf: "BA", nome: "Bahia" },
      { uf: "CE", nome: "Ceará" },
      { uf: "MA", nome: "Maranhão" },
      { uf: "PB", nome: "Paraíba" },
      { uf: "PE", nome: "Pernambuco" },
      { uf: "PI", nome: "Piauí" },
      { uf: "RN", nome: "Rio Grande do Norte" },
      { uf: "SE", nome: "Sergipe" },
    ],
  },
  {
    id: "centro-oeste",
    nome: "Centro-Oeste",
    estados: [
      { uf: "DF", nome: "Distrito Federal" },
      { uf: "GO", nome: "Goiás" },
      { uf: "MS", nome: "Mato Grosso do Sul" },
      { uf: "MT", nome: "Mato Grosso" },
    ],
  },
  {
    id: "sudeste",
    nome: "Sudeste",
    estados: [
      { uf: "ES", nome: "Espírito Santo" },
      { uf: "MG", nome: "Minas Gerais" },
      { uf: "RJ", nome: "Rio de Janeiro" },
      { uf: "SP", nome: "São Paulo" },
    ],
  },
  {
    id: "sul",
    nome: "Sul",
    estados: [
      { uf: "PR", nome: "Paraná" },
      { uf: "RS", nome: "Rio Grande do Sul" },
      { uf: "SC", nome: "Santa Catarina" },
    ],
  },
]

export const TODAS_UFS = REGIOES_BRASIL.flatMap((r) => r.estados.map((e) => e.uf))
