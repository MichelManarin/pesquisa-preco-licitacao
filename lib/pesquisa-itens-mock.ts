import type { ItemPesquisa } from "@/lib/pesquisa-itens-types"

const ITENS_PESQUISA_1: ItemPesquisa[] = [
  {
    id: "i1",
    pesquisaId: "1",
    descricao: "Parafuso sextavado M8",
    unidade: "UN",
    caracteristicasResumo: "M8 · inox · sextavado",
    caracteristicas: [
      { label: "Diâmetro", valor: "M8" },
      { label: "Material", valor: "Inox" },
      { label: "Tipo", valor: "Sextavado" },
      { label: "Comprimento", valor: "50 mm" },
    ],
    sugestaoIaCatalogoId: "c1",
    correspondencia: { catalogoItemId: "c1", origem: "ia", confianca: 94 },
  },
  {
    id: "i2",
    pesquisaId: "1",
    descricao: "Porca M8",
    unidade: "UN",
    caracteristicasResumo: "M8 · inox · porca",
    caracteristicas: [
      { label: "Diâmetro", valor: "M8" },
      { label: "Material", valor: "Inox" },
      { label: "Tipo", valor: "Porca sextavada" },
    ],
    sugestaoIaCatalogoId: "c4",
    correspondencia: { catalogoItemId: "c4", origem: "manual", confianca: 88 },
  },
  {
    id: "i3",
    pesquisaId: "1",
    descricao: "Tinta branca 18 litros",
    unidade: "UN",
    caracteristicasResumo: "acrílica · branca · 18L",
    caracteristicas: [
      { label: "Tipo", valor: "Acrílica" },
      { label: "Cor", valor: "Branca" },
      { label: "Volume", valor: "18 L" },
    ],
    sugestaoIaCatalogoId: "c6",
    correspondencia: { catalogoItemId: "c6", origem: "ia", confianca: 91 },
  },
  {
    id: "i4",
    pesquisaId: "1",
    descricao: "Massa corrida 25kg",
    unidade: "SC",
    caracteristicasResumo: "PVA · 25 kg",
    caracteristicas: [
      { label: "Base", valor: "PVA" },
      { label: "Peso", valor: "25 kg" },
    ],
    sugestaoIaCatalogoId: "c8",
    correspondencia: { catalogoItemId: "c8", origem: "ia", confianca: 96 },
  },
  {
    id: "i5",
    pesquisaId: "1",
    descricao: "Cimento portland 50kg",
    unidade: "SC",
    caracteristicasResumo: "CP-II · 50 kg",
    caracteristicas: [
      { label: "Tipo", valor: "CP-II" },
      { label: "Peso", valor: "50 kg" },
    ],
    sugestaoIaCatalogoId: "c9",
    correspondencia: null,
  },
  {
    id: "i6",
    pesquisaId: "1",
    descricao: "Cano PVC 25mm",
    unidade: "M",
    caracteristicasResumo: "PVC · soldável · 25 mm",
    caracteristicas: [
      { label: "Material", valor: "PVC" },
      { label: "Diâmetro", valor: "25 mm" },
      { label: "Junção", valor: "Soldável" },
    ],
    sugestaoIaCatalogoId: "c11",
    correspondencia: { catalogoItemId: "c12", origem: "manual", confianca: 72 },
  },
  {
    id: "i7",
    pesquisaId: "1",
    descricao: "Joelho PVC 25 90°",
    unidade: "UN",
    caracteristicasResumo: "PVC · 90° · 25 mm",
    caracteristicas: [
      { label: "Material", valor: "PVC" },
      { label: "Ângulo", valor: "90°" },
      { label: "Diâmetro", valor: "25 mm" },
    ],
    sugestaoIaCatalogoId: "c13",
    correspondencia: { catalogoItemId: "c13", origem: "ia", confianca: 89 },
  },
  {
    id: "i8",
    pesquisaId: "1",
    descricao: "Fio elétrico 2,5mm",
    unidade: "M",
    caracteristicasResumo: "2,5 mm² · flexível",
    caracteristicas: [
      { label: "Seção", valor: "2,5 mm²" },
      { label: "Tipo", valor: "Flexível" },
    ],
    sugestaoIaCatalogoId: "c14",
    correspondencia: null,
  },
]

const ITENS_POR_PESQUISA: Record<string, ItemPesquisa[]> = {
  "1": ITENS_PESQUISA_1,
  "2": ITENS_PESQUISA_1.map((item, idx) => ({
    ...item,
    id: `2-${item.id}`,
    pesquisaId: "2",
    correspondencia:
      idx % 3 === 0
        ? null
        : item.correspondencia
          ? { ...item.correspondencia, origem: idx % 2 === 0 ? "ia" : "manual" }
          : null,
  })),
  "3": ITENS_PESQUISA_1.slice(0, 5).map((item) => ({
    ...item,
    id: `3-${item.id}`,
    pesquisaId: "3",
  })),
}

export function getItensPesquisaMock(pesquisaId: string): ItemPesquisa[] {
  return (ITENS_POR_PESQUISA[pesquisaId] ?? ITENS_PESQUISA_1).map((item) => ({
    ...item,
    caracteristicas: [...item.caracteristicas],
    correspondencia: item.correspondencia
      ? { ...item.correspondencia }
      : null,
  }))
}
