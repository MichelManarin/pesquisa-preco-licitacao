export type CatalogoItem = {
  id: string
  descricao: string
  unidade: string
  fabricante?: string
}

const CATALOGO_BASE: CatalogoItem[] = [
  { id: "c1", descricao: "Parafuso sextavado M8×50 inox", unidade: "UN", fabricante: "Vonder" },
  { id: "c2", descricao: "Parafuso sextavado M8×45 zincado", unidade: "UN", fabricante: "Ciser" },
  { id: "c3", descricao: "Parafuso allen M8×40", unidade: "UN", fabricante: "Belzer" },
  { id: "c4", descricao: "Porca sextavada M8 inox", unidade: "UN", fabricante: "Vonder" },
  { id: "c5", descricao: "Arruela lisas M8 inox", unidade: "UN", fabricante: "Ciser" },
  { id: "c6", descricao: "Tinta acrílica branca 18L", unidade: "UN", fabricante: "Suvinil" },
  { id: "c7", descricao: "Tinta acrílica branca 3,6L", unidade: "UN", fabricante: "Coral" },
  { id: "c8", descricao: "Massa corrida PVA 25kg", unidade: "SC", fabricante: "Quartzolit" },
  { id: "c9", descricao: "Cimento CP-II 50kg", unidade: "SC", fabricante: "Votoran" },
  { id: "c10", descricao: "Cimento CP-II 25kg", unidade: "SC", fabricante: "Nassau" },
  { id: "c11", descricao: "Cano PVC soldável 25mm", unidade: "M", fabricante: "Tigre" },
  { id: "c12", descricao: "Cano PVC soldável 32mm", unidade: "M", fabricante: "Amanco" },
  { id: "c13", descricao: "Joelho PVC 90° 25mm", unidade: "UN", fabricante: "Tigre" },
  { id: "c14", descricao: "Fio 2,5mm² flexível 100m", unidade: "M", fabricante: "Prysmian" },
  { id: "c15", descricao: "Cabo flexível 2,5mm² 100m", unidade: "M", fabricante: "Nexans" },
]

const FABRICANTES = [
  "Vonder",
  "Ciser",
  "Belzer",
  "Tigre",
  "Amanco",
  "Suvinil",
  "Coral",
  "Quartzolit",
  "Prysmian",
  "Nexans",
] as const

function buildCatalogoGerado(): CatalogoItem[] {
  const itens: CatalogoItem[] = []
  let seq = 16

  const parafusos = ["sextavado", "allen", "francês", "auto-brocante"] as const
  const materiais = ["inox", "zincado", "galvanizado", "aço carbono"] as const
  for (const tipo of parafusos) {
    for (const m of materiais) {
      for (let d = 4; d <= 12; d++) {
        for (let comp = 20; comp <= 80; comp += 5) {
          if (itens.length >= 280) return itens
          const fab = FABRICANTES[seq % FABRICANTES.length]
          itens.push({
            id: `c${seq}`,
            descricao: `Parafuso ${tipo} M${d}×${comp} ${m}`,
            unidade: "UN",
            fabricante: fab,
          })
          seq++
        }
      }
    }
  }

  const cores = ["branca", "cinza", "bege", "azul", "verde"] as const
  const volumes = ["900ml", "3,6L", "12L", "18L", "20L"] as const
  for (const cor of cores) {
    for (const vol of volumes) {
      if (itens.length >= 280) return itens
      itens.push({
        id: `c${seq}`,
        descricao: `Tinta acrílica ${cor} ${vol}`,
        unidade: "UN",
        fabricante: FABRICANTES[seq % FABRICANTES.length],
      })
      seq++
    }
  }

  const diametros = [20, 25, 32, 40, 50, 60] as const
  for (const d of diametros) {
    for (let m = 1; m <= 6; m++) {
      if (itens.length >= 280) return itens
      itens.push({
        id: `c${seq}`,
        descricao: `Cano PVC soldável ${d}mm · barra ${m}m`,
        unidade: "M",
        fabricante: FABRICANTES[seq % FABRICANTES.length],
      })
      seq++
    }
  }

  return itens
}

export const CATALOGO_MOCK: CatalogoItem[] = [
  ...CATALOGO_BASE,
  ...buildCatalogoGerado(),
]

export function getCatalogoItem(id: string) {
  return CATALOGO_MOCK.find((c) => c.id === id)
}
