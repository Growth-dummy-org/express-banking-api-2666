// Node/Express + TypeScript banking API (build variant 2)

export interface Banking {
  id: number
  name: string
  notes?: string
}

const items: Banking[] = []
let seq = 0

export function all(): Banking[] {
  return items
}

export function add(name: string): Banking {
  const item: Banking = { id: ++seq, name }
  items.push(item)
  return item
}
