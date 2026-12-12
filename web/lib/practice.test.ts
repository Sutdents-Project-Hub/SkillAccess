import assert from "node:assert/strict"
import test from "node:test"
import { coinTotal, coins, freshState, initialValues, newAttempt, readState, saveAttempt, scenarioFor, taskIds, validate, variantCount, type Scenario } from "./practice.ts"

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
