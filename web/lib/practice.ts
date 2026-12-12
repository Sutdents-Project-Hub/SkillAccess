export type Language = "zh" | "en"
export type Copy = readonly [string, string]
export const local = (language: Language, pair: Copy) => pair[language === "zh" ? 0 : 1]

export const taskIds = ["pick", "shelf", "stock", "change", "check"] as const
export type TaskId = typeof taskIds[number]
export const support = [
  ["一次給我一個步驟", "Give me one step at a time"],
  ["先示範給我看", "Show me an example first"],
  ["提供圖示或文字清單", "Provide pictures or a written checklist"],
  ["給我時間再核對一次", "Give me time to double-check"],
] as const
export const products = [
  ["燕麥奶", "Oat milk"], ["草莓果醬", "Strawberry jam"], ["檸檬汽水", "Lemon soda"],
  ["海鹽餅乾", "Sea salt crackers"], ["蘋果汁", "Apple juice"], ["蜂蜜", "Honey"],
] as const
export const coins = [50, 20, 10, 5, 1]

export const tasks: Record<TaskId, { title: Copy; intro: Copy; proof: Copy; steps: [Copy, Copy]; hint: Copy }> = {
  pick: {
    title: ["按單揀貨", "Pick an order"], intro: ["照訂單把正確商品放進購物籃。", "Pack the right items and quantities into a basket."],
    proof: ["依訂單配齊商品與數量", "Matched the items and quantities on an order"],
    steps: [["閱讀揀貨單", "Read the pick list"], ["把商品放進籃子", "Pack the basket"]],
    hint: ["逐項看揀貨單，數一數籃子裡的件數。沒出現在清單上的商品要放回去。", "Compare each basket quantity with the list. Put back any items that aren’t on it."],
  },
  shelf: {
    title: ["商品上架", "Arrange a shelf"], intro: ["按到期日安排前後順序。", "Arrange products by their expiry dates."],
    proof: ["依到期日將較早到期的商品擺在前面", "Placed products with earlier expiry dates at the front"],
    steps: [["看每盒商品的日期", "Read the date on each carton"], ["排好貨架順序", "Arrange the shelf"]],
    hint: ["先比月份，再比日期。最早到期的放最前面。", "Compare the months, then the days. Put the earliest date at the front."],
  },
  stock: {
    title: ["盤點補貨", "Restock inventory"], intro: ["看架上的件數，從庫房補足。", "Count what’s on the shelf and bring more from storage."],
    proof: ["依現有數量與目標數量補足貨架", "Restocked shelves to match their target quantities"],
    steps: [["比較庫存和目標", "Compare the counts and targets"], ["從庫房補上缺的商品", "Move products from storage"]],
    hint: ["用目標件數減掉架上件數。如果已達目標，就保持 0。", "Subtract the shelf count from the target. Leave it at 0 if the shelf already meets the target."],
  },
  change: {
    title: ["收銀找零", "Make change"], intro: ["用錢箱裡的硬幣找出正確金額。", "Choose coins from the till to make the correct change."],
    proof: ["比較付款與售價，數出正確的找零", "Compared payment with price and counted out the correct change"],
    steps: [["讀收據和客人付款", "Read the receipt and payment"], ["數出要找的硬幣", "Count out the change"]],
    hint: ["用付款金額減掉售價，再看看你選的硬幣加起來是多少。", "Subtract the price from the amount paid, then add up the coins you picked."],
  },
  check: {
    title: ["訂單核對", "Check a dispatch"], intro: ["核對訂單和出貨籃，修正有差異的品項。", "Compare the order with the packed items and correct any differences."],
    proof: ["找出品項的數量差異並修正出貨籃", "Identified quantity differences and corrected a packed order"],
    steps: [["找出數量有差的商品", "Find the quantity differences"], ["修正出貨籃", "Correct the packed order"]],
    hint: ["每列都比較一次。少了就加，多了就減，數量相同就保留。", "Compare each row. Add missing units, remove extras and leave matching quantities as they are."],
  },
}

type Quantity = { product: number; target: number; initial: number }
export type Scenario =
  | { kind: "pick" | "stock" | "check"; rows: Quantity[] }
  | { kind: "shelf"; labels: string[]; product: number }
  | { kind: "change"; paid: number; price: number; available: number[] }

// These first three scenarios are part of the saved-record format.
const originalVariants = [
  { items: [0, 1, 2], order: [2, 1, 0], shelf: [3, 0, 2], stock: [4, 3, 4], packed: [1, 1, 2], dates: ["08-21", "08-05", "08-13"], price: 27, paid: 50 },
  { items: [3, 4, 5], order: [1, 0, 3], shelf: [2, 1, 0], stock: [4, 5, 4], packed: [1, 2, 2], dates: ["09-07", "08-25", "09-02"], price: 63, paid: 100 },
  { items: [2, 5, 0], order: [0, 2, 1], shelf: [0, 2, 3], stock: [3, 2, 5], packed: [2, 0, 1], dates: ["10-03", "09-14", "08-29"], price: 39, paid: 50 },
]
export const variantCount = 12

const expiryOrders = [[0, 2, 1], [1, 0, 2], [2, 0, 1], [2, 1, 0], [1, 2, 0]]

function generatedScenario(task: TaskId, index: number): Scenario {
  const group = Math.floor(index / 3)
  const position = index % 3
  const items = [index, index + 1 + group, index + 3 + group].map((item) => item % products.length)

  if (task === "shelf") {
    const firstDay = 3 + index * 10
    const dates = [firstDay, firstDay + 6 + position, firstDay + 18 + group]
      .map((day) => new Date(Date.UTC(2026, 5, day)).toISOString().slice(5, 10))
    return { kind: task, labels: expiryOrders[index % expiryOrders.length].map((i) => dates[i]), product: items[0] }
  }
  if (task === "change") {
    const change = 14 + index * 4
    const paid = position === 0 && change < 40 ? 50 : 100
    // Two $20 coins, a $10, a $5 and four $1 coins cover every generated amount.
    return { kind: task, paid, price: paid - change, available: [index % 2, 2, 1 + group % 2, 1 + position, 4 + index % 2] }
  }

  const order = [5 + position, 1 + group, 0]
  const additions = [1 + position, 2 + group, 0]
  const corrections = [1 + position, -1 - group, 0]
  return { kind: task, rows: items.map((product, row) => {
    const slot = (row + group) % items.length
    if (task === "pick") return { product, target: order[slot], initial: 0 }
    if (task === "stock") {
      const initial = 1 + (index + row) % 4
      return { product, target: initial + additions[slot], initial }
    }
    const target = order[slot] || 2
    return { product, target, initial: target - corrections[slot] }
  }) }
}

export function scenarioFor(task: TaskId, variant: number): Scenario {
  const number = variant % variantCount
  if (Number.isInteger(number) && number >= originalVariants.length) return generatedScenario(task, number - originalVariants.length)
  const spec = originalVariants[number] ?? originalVariants[0]
  if (task === "shelf") return { kind: task, labels: spec.dates, product: spec.items[0] }
  if (task === "change") return { kind: task, paid: spec.paid, price: spec.price, available: [1, 3, 4, 5, 5] }
  const target = task === "stock" ? spec.stock : spec.order
  const initial = task === "stock" ? spec.shelf : task === "check" ? spec.packed : [0, 0, 0]
  return { kind: task, rows: spec.items.map((product, index) => ({ product, target: target[index], initial: initial[index] })) }
}

export function initialValues(scenario: Scenario) {
  if (scenario.kind === "shelf") return scenario.labels.map((_, index) => index)
  if (scenario.kind === "change") return coins.map(() => 0)
  return scenario.rows.map((row) => scenario.kind === "check" ? row.initial : 0)
}

export function coinTotal(values: number[]) {
  return coins.reduce((sum, coin, index) => sum + coin * values[index], 0)
}

export function formatExpiry(language: Language, value: string) {
  const [month, day] = value.split("-").map(Number)
  if (language === "zh") return `${month} 月 ${day} 日`
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(2026, month - 1, day)))
}

function shelfOrder(labels: string[]) {
  return labels.map((_, index) => index).sort((a, b) => labels[a].localeCompare(labels[b]))
}

// Try larger coins first, backtracking when the remaining denominations cannot make the amount.
function findCoins(available: number[], remaining: number, index = 0): number[] | null {
  if (index === coins.length) return remaining === 0 ? [] : null
  const max = Math.min(available[index], Math.floor(remaining / coins[index]))
  for (let count = max; count >= 0; count--) {
    const rest = findCoins(available, remaining - count * coins[index], index + 1)
    if (rest) return [count, ...rest]
  }
  return null
}

type ChangeScenario = Extract<Scenario, { kind: "change" }>

export function worksheetAnswer(scenario: Exclude<Scenario, ChangeScenario>): number[]
export function worksheetAnswer(scenario: Scenario): number[] | null
export function worksheetAnswer(scenario: Scenario): number[] | null {
  if (scenario.kind === "shelf") return shelfOrder(scenario.labels)
  if (scenario.kind === "change") return findCoins(scenario.available, scenario.paid - scenario.price)
  return scenario.rows.map((row) => row.target - (scenario.kind === "stock" ? row.initial : 0))
}

export function validate(scenario: Scenario, values: number[]): number[] {
  if (scenario.kind === "shelf") {
    return shelfOrder(scenario.labels).flatMap((label, index) => scenario.labels[values[index]] === scenario.labels[label] ? [] : [index])
  }
  if (scenario.kind === "change") return coinTotal(values) === scenario.paid - scenario.price ? [] : [0]
  return scenario.rows.flatMap((row, index) => values[index] + (scenario.kind === "stock" ? row.initial : 0) === row.target ? [] : [index])
}

export function limits(scenario: Scenario) {
  if (scenario.kind === "change") return scenario.available
  if (scenario.kind === "shelf") return scenario.labels.map(() => scenario.labels.length - 1)
  return scenario.rows.map(() => 9)
}

export type Attempt = { task: TaskId; variant: number; step: 0 | 1 | 2; values: number[] }
export type RecordItem = { task: TaskId; variant: number; at: string; values: number[] }

export function countScenarios(records: RecordItem[], task: TaskId) {
  return new Set(records.filter((record) => record.task === task).map((record) => record.variant)).size
}

export function worksheetVariant(task: TaskId, current: number, records: RecordItem[]) {
  const practiced = new Set(records.filter((record) => record.task === task).map((record) => record.variant))
  for (let offset = 1; offset < variantCount; offset++) {
    const candidate = (current + offset) % variantCount
    if (!practiced.has(candidate)) return candidate
  }
  return (current + 1) % variantCount
}

export type State = {
  language: Language; large: boolean; contrast: boolean; simple: boolean
  attempt: Attempt | null; drafts: Partial<Record<TaskId, Attempt>>; records: RecordItem[]
  selected: TaskId[]; support: number[]
}
export const storageKey = "skillaccess.v1"

export function freshState(): State {
  return { language: "zh", large: false, contrast: false, simple: false, attempt: null, drafts: {}, records: [], selected: [], support: [] }
}

export function newAttempt(task: TaskId, records: RecordItem[]): Attempt {
  const last = records.find((record) => record.task === task)
  const variant = last ? (last.variant + 1) % variantCount : 0
  return { task, variant, step: 0, values: initialValues(scenarioFor(task, variant)) }
}

function isTask(value: unknown): value is TaskId {
  return taskIds.includes(value as TaskId)
}

function parsedWork(value: unknown) {
  if (!value || typeof value !== "object") return null
  const { task, variant, values } = value as Partial<Attempt>
  if (!isTask(task) || typeof variant !== "number" || !Number.isInteger(variant) || variant < 0 || variant >= variantCount || !Array.isArray(values)) return null
  const scenario = scenarioFor(task, variant)
  const caps = limits(scenario)
  if (values.length !== caps.length || values.some((entry, index) => !Number.isInteger(entry) || entry < 0 || entry > caps[index])) return null
  if (scenario.kind === "shelf" && new Set(values).size !== caps.length) return null
  return { task, variant, values }
}

export function saveAttempt(state: State, attempt: Attempt): State {
  const drafts = { ...state.drafts }
  if (attempt.step === 2) delete drafts[attempt.task]
  else drafts[attempt.task] = attempt
  return { ...state, attempt, drafts }
}

export function readState(raw: string | null): State {
  const blank = freshState()
  if (!raw) return blank
  try {
    const saved = JSON.parse(raw) as Partial<State> | null
    if (!saved || typeof saved !== "object") return blank
    const work = parsedWork(saved.attempt)
    const step = saved.attempt?.step
    const records = Array.isArray(saved.records) ? saved.records.flatMap((entry): RecordItem[] => {
      const proof = parsedWork(entry)
      if (!proof || typeof entry.at !== "string" || !Number.isFinite(Date.parse(entry.at)) || validate(scenarioFor(proof.task, proof.variant), proof.values).length) return []
      return [{ ...proof, at: entry.at }]
    }) : []
    const attempt = work && (step === 0 || step === 1 || (step === 2 && records.some((r) => r.task === work.task && r.variant === work.variant && r.values.every((v, i) => v === work.values[i]))))
      ? { ...work, step } : null
    const drafts: State["drafts"] = {}
    for (const id of taskIds) {
      const entry = saved.drafts?.[id]
      const draft = parsedWork(entry)
      if (draft && draft.task === id && (entry?.step === 0 || entry?.step === 1)) drafts[id] = { ...draft, step: entry.step }
    }
    if (attempt && attempt.step < 2) drafts[attempt.task] = attempt
    return {
      language: saved.language === "en" ? "en" : "zh",
      large: saved.large === true, contrast: saved.contrast === true, simple: saved.simple === true,
      attempt, drafts, records,
      selected: Array.isArray(saved.selected) ? [...new Set(saved.selected.filter((id) => isTask(id) && records.some((r) => r.task === id)))] : [],
      support: Array.isArray(saved.support) ? [...new Set(saved.support.filter((id) => Number.isInteger(id) && id >= 0 && id < support.length))] : [],
    }
  } catch {
    return blank
  }
}
