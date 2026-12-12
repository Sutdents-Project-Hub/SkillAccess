import assert from "node:assert/strict"
import test from "node:test"
import { coinTotal, coins, countScenarios, formatExpiry, freshState, initialValues, limits, newAttempt, readState, saveAttempt, scenarioFor, taskIds, validate, variantCount, worksheetAnswer, worksheetVariant, type Attempt, type RecordItem, type Scenario } from "./practice.ts"

function solve(scenario: Scenario): number[] {
  if (scenario.kind === "shelf") return [...scenario.labels].sort().map((label) => scenario.labels.indexOf(label))
  if (scenario.kind === "change") {
    let remaining = scenario.paid - scenario.price
    return coins.map((coin, index) => {
      const count = Math.min(scenario.available[index], Math.floor(remaining / coin))
      remaining -= coin * count
      return count
    })
  }
  return scenario.rows.map((row) => row.target - (scenario.kind === "stock" ? row.initial : 0))
}

for (const task of taskIds) {
  test(`${task}: each scenario rejects a wrong attempt and accepts the required task actions`, () => {
    for (let variant = 0; variant < variantCount; variant++) {
      const scenario = scenarioFor(task, variant)
      assert.ok(validate(scenario, initialValues(scenario)).length > 0)
      const result = solve(scenario)
      assert.deepEqual(validate(scenario, result), [])
      if (scenario.kind === "change") {
        assert.ok(result.every((value, i) => value >= 0 && value <= scenario.available[i]))
        assert.equal(coinTotal(result), scenario.paid - scenario.price)
      }
    }
  })
}

test("the till uses Taiwanese dollar denominations", () => {
  assert.deepEqual(coins, [50, 20, 10, 5, 1])
})

for (const task of taskIds) {
  test(`${task}: paper answers solve all twelve scenarios within the online limits`, () => {
    assert.equal(variantCount, 12)
    for (let variant = 0; variant < variantCount; variant++) {
      const scenario = scenarioFor(task, variant)
      const result = worksheetAnswer(scenario)
      assert.ok(result)
      assert.deepEqual(validate(scenario, result), [])
      assert.ok(result.every((count, i) => Number.isInteger(count) && count >= 0 && count <= limits(scenario)[i]))
      if (scenario.kind === "change") {
        assert.equal(result.length, scenario.available.length)
        assert.ok(result.every((count, i) => Number.isInteger(count) && count >= 0 && count <= scenario.available[i]))
        assert.equal(coinTotal(result), scenario.paid - scenario.price)
        assert.ok(scenario.paid > scenario.price && scenario.price > 0)
      } else if (scenario.kind === "shelf") {
        assert.deepEqual(result.map((index) => scenario.labels[index]), [...scenario.labels].sort())
        assert.equal(new Set(scenario.labels).size, 3)
        for (const label of scenario.labels) {
          assert.match(label, /^\d{2}-\d{2}$/)
          assert.ok(formatExpiry("zh", label).includes("月"))
          assert.match(formatExpiry("en", label), /^[A-Z][a-z]+ \d{1,2}$/)
        }
      } else {
        assert.deepEqual(result, solve(scenario))
        assert.equal(new Set(scenario.rows.map((row) => row.product)).size, 3)
        if (scenario.kind === "pick" || scenario.kind === "stock") assert.ok(result.some((count) => count > 0))
        if (scenario.kind === "check") assert.ok(scenario.rows.some((row) => row.initial !== row.target))
      }
    }
  })
}

test("each bank is unique and adjacent answers change except for the first two original shelf orders", () => {
  for (const task of taskIds) {
    const scenarios = Array.from({ length: variantCount }, (_, variant) => scenarioFor(task, variant))
    assert.equal(new Set(scenarios.map((scenario) => JSON.stringify(scenario))).size, variantCount)
    const answers = scenarios.map((scenario) => scenario.kind === "change" ? scenario.paid - scenario.price : worksheetAnswer(scenario))
    if (task === "shelf") assert.equal(new Set(answers.map((answer) => JSON.stringify(answer))).size, 5)
    if (task === "change") assert.equal(new Set(answers).size, variantCount)
    for (let variant = 0; variant < variantCount; variant++) {
      if (task === "shelf" && variant === 0) continue
      assert.notDeepEqual(answers[variant], answers[(variant + 1) % variantCount], `${task}, variant ${variant}`)
    }
  }
})

test("the three original variant numbers keep their full task data", () => {
  const original = [
    { items: [0, 1, 2], order: [2, 1, 0], shelf: [3, 0, 2], stock: [4, 3, 4], packed: [1, 1, 2], dates: ["08-21", "08-05", "08-13"], price: 27, paid: 50 },
    { items: [3, 4, 5], order: [1, 0, 3], shelf: [2, 1, 0], stock: [4, 5, 4], packed: [1, 2, 2], dates: ["09-07", "08-25", "09-02"], price: 63, paid: 100 },
    { items: [2, 5, 0], order: [0, 2, 1], shelf: [0, 2, 3], stock: [3, 2, 5], packed: [2, 0, 1], dates: ["10-03", "09-14", "08-29"], price: 39, paid: 50 },
  ]
  for (const [variant, fixture] of original.entries()) {
    assert.deepEqual(scenarioFor("shelf", variant), { kind: "shelf", labels: fixture.dates, product: fixture.items[0] })
    assert.deepEqual(scenarioFor("change", variant), { kind: "change", price: fixture.price, paid: fixture.paid, available: [1, 3, 4, 5, 5] })
    for (const [task, targets, starting] of [
      ["pick", fixture.order, [0, 0, 0]], ["stock", fixture.stock, fixture.shelf], ["check", fixture.order, fixture.packed],
    ] as const) {
      assert.deepEqual(scenarioFor(task, variant), { kind: task, rows: fixture.items.map((product, i) => ({ product, target: targets[i], initial: starting[i] })) })
    }
  }
})

test("legacy and generated records and drafts reopen under the same variant numbers", () => {
  for (const task of taskIds) {
    for (let variant = 0; variant < variantCount; variant++) {
      const scenario = scenarioFor(task, variant)
      const values = worksheetAnswer(scenario)
      assert.ok(values)
      const record: RecordItem = { task, variant, values, at: "2026-12-12" }
      const draft: Attempt = { task, variant, values: initialValues(scenario), step: 1 }
      const base = { ...freshState(), records: [record], selected: [task] }
      const saved = saveAttempt(base, draft)
      assert.deepEqual(readState(JSON.stringify(saved)), saved)
      const complete = saveAttempt(base, { ...draft, values, step: 2 })
      assert.deepEqual(readState(JSON.stringify(complete)), complete)
    }
  }
})

test("paper follow-up skips practiced variants and wraps, then picks another practiced one if needed", () => {
  const record = (task: RecordItem["task"], variant: number): RecordItem => {
    const values = worksheetAnswer(scenarioFor(task, variant))
    assert.ok(values)
    return { task, variant, values, at: "2026-12-12" }
  }
  const partial = [record("pick", 11), record("pick", 0), record("pick", 0), record("check", 1)]
  assert.equal(worksheetVariant("pick", 11, partial), 1)
  assert.equal(worksheetVariant("pick", 3, []), 4)
  const full = Array.from({ length: variantCount }, (_, variant) => record("pick", variant))
  assert.equal(worksheetVariant("pick", 11, full), 0)
  const reopened = readState(JSON.stringify({ ...freshState(), records: [...partial, ...full] }))
  assert.equal(countScenarios(reopened.records, "pick"), variantCount)
})

test("the worksheet coin example can skip an available denomination and detects an impossible till", () => {
  const scenario: Scenario = { kind: "change", price: 50, paid: 110, available: [1, 3, 0, 0, 0] }
  assert.deepEqual(worksheetAnswer(scenario), [0, 3, 0, 0, 0])
  assert.equal(worksheetAnswer({ ...scenario, available: [1, 2, 0, 0, 0] }), null)
})

test("worksheet and online expiry dates can be read in both languages", () => {
  assert.equal(formatExpiry("zh", "08-05"), "8 月 5 日")
  assert.equal(formatExpiry("en", "08-05"), "Aug 5")
})

test("scenario coverage deduplicates valid saved records within one task", () => {
  const variants = [0, 1, 2, 0, 1]
  const records: RecordItem[] = variants.map((variant) => ({ task: "pick", variant, at: "2026-12-12", values: solve(scenarioFor("pick", variant)) }))
  records.push({ task: "check", variant: 2, at: "2026-12-12", values: solve(scenarioFor("check", 2)) })
  const saved = readState(JSON.stringify({ ...freshState(), records })).records
  assert.equal(countScenarios(saved, "pick"), 3)
  assert.equal(countScenarios(saved, "check"), 1)
  assert.equal(countScenarios(saved, "stock"), 0)
})

test("replay advances to a different scenario and cycles", () => {
  for (const task of taskIds) for (let variant = 0; variant < variantCount; variant++) {
    const records = [{ task, variant, at: "2026-12-12", values: solve(scenarioFor(task, variant)) }]
    const next = newAttempt(task, records)
    assert.equal(next.variant, (variant + 1) % variantCount)
    assert.notDeepEqual(scenarioFor(task, variant), scenarioFor(task, next.variant))
  }
})

test("persisted settings, checked records, selections and separate drafts round-trip", () => {
  const attempt = { ...newAttempt("pick", []), step: 1 as const, values: [1, 0, 0] }
  const second = newAttempt("stock", [])
  const records = [{ task: "change" as const, variant: 0, at: "2026-12-12", values: solve(scenarioFor("change", 0)) }]
  const state = saveAttempt(saveAttempt({
    ...freshState(), language: "en", large: true, simple: true, contrast: true, records, selected: ["change"], support: [1, 3],
  }, attempt), second)
  assert.deepEqual(readState(JSON.stringify(state)), state)
})

test("bad data falls back to safe defaults and incomplete work never becomes a record", () => {
  for (const raw of [null, "bad JSON", "null", "17"]) assert.deepEqual(readState(raw), freshState())
  const state = readState(JSON.stringify({
    language: "other", large: "true", selected: ["pick"], support: [-1, "1", 2, 2],
    attempt: { task: "shelf", variant: 0, step: 2, values: [1, 1, 2] },
    records: [null, { task: "change", variant: 0, at: "2026-12-12", values: [0, 0, 0, 0, 0] }],
  }))
  assert.deepEqual(state, { ...freshState(), support: [2] })
})
