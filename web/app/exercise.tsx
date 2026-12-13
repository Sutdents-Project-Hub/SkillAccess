"use client"

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, CircleHelp, Coins, FileText, Minus, Plus } from "lucide-react"
import { useRef, useState } from "react"
import { focusContent } from "./navigation"
import { Merchandise, TaskArt } from "./illustrations"
import { challengeOutcome, coinTotal, coins, differences, formatExpiry, limits, local, outcomeLabel, products, rememberDifferences, scenarioFor, tasks, type Attempt, type Difference, type DifferenceFocus, type Language, type Recommendation } from "../lib/practice"

const focusCopy: Record<DifferenceFocus["kind"], readonly [string, string]> = {
  missing: ["辨認少放", "spotting missing quantities"],
  extra: ["辨認多放", "spotting extra quantities"],
  "wrong-item": ["辨認錯品", "spotting items that aren’t ordered"],
  order: ["比較到期日順序", "comparing expiry dates"],
  change: ["核對找零差額", "checking the change amount"],
}

type Props = {
  attempt: Attempt; language: Language; simple: boolean
  onUpdate: (attempt: Attempt) => void; onComplete: () => void
  recommendation: Recommendation | null
  onBack: () => void; onChallenge: () => void; onPortfolio: () => void; onWorksheet: () => void
  renderSpeech: (text: string) => React.ReactNode
}

export function Exercise({ attempt, language, simple, onUpdate, onComplete, onBack, recommendation, onChallenge, onPortfolio, onWorksheet, renderSpeech }: Props) {
  const t = (zh: string, en: string) => local(language, [zh, en])
  const { task, step, values, variant } = attempt
  const info = tasks[task]
  const scenario = scenarioFor(task, variant)
  const caps = limits(scenario)
  const [feedback, setFeedback] = useState<Difference[]>([])
  const [hint, setHint] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const money = (amount: number) => `NT$${amount}`

  function toStep(next: 0 | 1) {
    setHint(false)
    setFeedback([])
    onUpdate({ ...attempt, step: next })
    requestAnimationFrame(() => focusContent(heading.current))
  }
  function adjust(index: number, change: number) {
    const next = values.map((value, i) => i === index ? Math.max(0, Math.min(caps[i], value + change)) : value)
    onUpdate({ ...attempt, values: next })
  }
  function move(index: number, change: number) {
    const next = [...values]
    const target = index + change
    if (target < 0 || target >= next.length) return
    next[index] = values[target]
    next[target] = values[index]
    onUpdate({ ...attempt, values: next })
    requestAnimationFrame(() => focusContent(document.getElementById(`shelf-${next[target]}-${target === 0 || target === next.length - 1 ? -change : change}`)))
  }
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (step !== 1) return
    const errors = differences(scenario, values)
    setFeedback(errors)
    if (errors.length) {
      onUpdate({
        ...attempt,
        ...(attempt.challenge && { challenge: "assisted" }),
        focus: rememberDifferences(attempt.focus ?? [], errors),
      })
      return
    }
    setHint(false)
    onComplete()
    requestAnimationFrame(() => focusContent(heading.current))
  }
  const productName = (index: number) => local(language, products[index])
  const date = (value: string) => formatExpiry(language, value)
  const stepTitle = step === 2 ? t("完成練習！", "Practice complete!") : local(language, info.steps[step])
  const speechDetail = scenario.kind === "shelf"
    ? scenario.labels.map((value, i) => `${t("商品", "Item")} ${i + 1}，${date(value)}`).join("。")
    : scenario.kind === "change" ? t(`售價新台幣 ${scenario.price} 元。付款新台幣 ${scenario.paid} 元。`, `Price ${scenario.price} Taiwan dollars. Paid ${scenario.paid} Taiwan dollars.`)
    : scenario.rows.filter((row) => scenario.kind !== "pick" || row.target > 0).map((row) => {
      const target = t(`${productName(row.product)}，需要 ${row.target} 件`, `${productName(row.product)}, need ${row.target}`)
      return scenario.kind === "pick" ? target : `${target}，${t(`目前 ${row.initial} 件`, `currently ${row.initial}`)}`
    }).join("。")

  const outcome = step === 2 ? challengeOutcome(attempt) : undefined
  const reason = recommendation?.reason === "focus"
    ? t(
      `換一個情境，可以再練習${recommendation.kinds.map((kind) => local(language, focusCopy[kind])).join("、")}。`,
      `Try a different scenario to practice ${new Intl.ListFormat("en").format(recommendation.kinds.map((kind) => local(language, focusCopy[kind])))}.`,
    )
    : recommendation?.reason === "review"
      ? t("同一職務的其他情境都練過了。換一題複習。", "You’ve practiced every other scenario for this task. Try one again.")
      : t("換同一職務一個還沒完成的情境，看看能不能自己核對。", "Try a new scenario in the same task and check your work on your own.")

  function feedbackText(item: Difference) {
    if (item.kind === "change") {
      const amount = money(Math.abs(item.amount))
      return item.amount > 0 ? t(`找零還差 ${amount}。`, `The change is ${amount} short.`) : t(`找零多了 ${amount}。`, `The change is ${amount} over.`)
    }
    if (item.kind === "order") {
      return t(`位置 ${item.index + 1}：目前是 ${date(item.actual)}，請找 ${date(item.expected)} 到期的商品。`,
        `Position ${item.index + 1}: you placed ${date(item.actual)}. Look for the item expiring on ${date(item.expected)}.`)
    }
    const name = productName(item.product)
    if (item.kind === "wrong-item") return t(`${name}不在訂單上，請拿回 ${item.amount} 件。`, `${name} isn’t on the order. Remove ${item.amount}.`)
    return item.kind === "missing"
      ? t(`${name}還少 ${item.amount} 件。`, `${name}: ${item.amount} too few.`)
      : t(`${name}多了 ${item.amount} 件。`, `${name}: ${item.amount} too many.`)
  }

  function counter(index: number, name: string) {
    return <div className="counter" role="group" aria-label={name}>
      <button type="button" className="icon-button" onClick={() => adjust(index, -1)} disabled={values[index] === 0} aria-label={t(`減少一個${name}`, `Remove one ${name}`)}><Minus size={18}/></button>
      <output aria-label={t(`${name}的數量`, `${name} quantity`)}>{values[index]}</output>
      <button type="button" className="icon-button" onClick={() => adjust(index, 1)} disabled={values[index] === caps[index]} aria-label={t(`增加一個${name}`, `Add one ${name}`)}><Plus size={18}/></button>
    </div>
  }
  return <section className="workbench">
    <button className="back-button" onClick={onBack}><ArrowLeft size={18}/>{t("所有練習", "All practice")}</button>
    <div className="work-layout">
      <aside className="work-aside">
        <div className={`work-art art-${task}`}><TaskArt task={task}/></div>
        <h2>{local(language, info.title)}</h2>
        <p>{local(language, info.intro)}</p>
        <p className="scenario-label">{t(`練習情境 ${variant + 1} · 虛構店舖資料`, `Scenario ${variant + 1} · Fictional store data`)}</p>
        <ol className="step-list">
          {info.steps.map((label, i) => <li key={i} aria-current={step === i ? "step" : undefined}><span>{step > i ? <Check size={14}/> : i + 1}</span>{local(language, label)}</li>)}
        </ol>
      </aside>
      <div className="work-surface" data-step={step}>
        <div className="work-heading">
          <div>
            <p className="eyebrow">{step === 2 ? t("已完成", "COMPLETE") : attempt.challenge ? t("獨立挑戰", "INDEPENDENT CHALLENGE") : t(`步驟 ${step + 1}／2`, `STEP ${step + 1} OF 2`)}</p>
            <h1 tabIndex={-1} ref={heading}>{stepTitle}</h1>
          </div>
          {step !== 2 && renderSpeech(`${stepTitle}。 ${speechDetail}`)}
        </div>
        {step === 2 ? <div className="completion">
          <p>{local(language, info.proof)}{t("。這次操作已存進我的成果。", ". This attempt was added to My work.")}</p>
          {outcome && <p className="challenge-outcome">{outcomeLabel(language, outcome)}</p>}
          {recommendation && <div className="challenge-next">
            <h2>{t(`下一題：情境 ${recommendation.variant + 1}`, `Next up: Scenario ${recommendation.variant + 1}`)}</h2>
            <p>{reason}</p>
            <button className="primary" onClick={onChallenge}>{t("開始獨立挑戰", "Start an independent challenge")}<ArrowRight size={18}/></button>
          </div>}
          <div className="actions">
            <button className="secondary" onClick={onPortfolio}>{t("查看我的成果", "View my work")}</button>
            <button id="practice-worksheet" className="secondary" onClick={onWorksheet}><FileText size={18} aria-hidden="true"/>{t("換一題做紙本實作", "Try another scenario on paper")}</button>
          </div>
        </div> : <form onSubmit={submit}>
          {attempt.challenge && step === 1 && <p className="work-intro">{t("先自己試試。準備好再核對，卡住時也可以看提示。", "Try it on your own first. Check when you’re ready, or open a hint if you get stuck.")}</p>}
          {!simple && (!attempt.challenge || step === 0) && <p className="work-intro">{step === 0 ? t("先看看這次會用到的資料。準備好就繼續。", "Look over the information and continue when you’re ready.") : t("照情境調整內容，準備好再核對。", "Make your changes, then check your work when you’re ready.")}</p>}
          {scenario.kind === "shelf" ? <ol className="exercise-list" aria-label={step === 0 ? t("商品日期", "Product dates") : t("由前到後的排序", "Shelf order from front to back")}>
            {(step === 0 ? scenario.labels.map((_, i) => i) : values).map((index, position) => <li key={index}>
              <div className="item-info"><Merchandise index={scenario.product}/><div><strong>{step === 0 ? productName(scenario.product) : t(`位置 ${position + 1} · ${productName(scenario.product)}`, `Position ${position + 1} · ${productName(scenario.product)}`)}</strong><small>{t("到期日", "Expires")} {date(scenario.labels[index])}</small></div></div>
              {step === 1 && <div className="counter">
                <button id={`shelf-${index}--1`} type="button" className="icon-button" onClick={() => move(position, -1)} disabled={position === 0} aria-label={t(`把 ${date(scenario.labels[index])} 往前移`, `Move ${date(scenario.labels[index])} forward`)}><ArrowUp size={18}/></button>
                <button id={`shelf-${index}-1`} type="button" className="icon-button" onClick={() => move(position, 1)} disabled={position === values.length - 1} aria-label={t(`把 ${date(scenario.labels[index])} 往後移`, `Move ${date(scenario.labels[index])} back`)}><ArrowDown size={18}/></button>
              </div>}
            </li>)}
          </ol> : scenario.kind === "change" ? <>
            <dl className="receipt"><div><dt>{t("售價", "Price")}</dt><dd>{money(scenario.price)}</dd></div><div><dt>{t("客人付款", "Paid")}</dt><dd>{money(scenario.paid)}</dd></div></dl>
            {step === 1 && <><ul className="exercise-list">
              {coins.map((coin, i) => <li key={coin}><div className="item-info"><span className="coin"><Coins size={20}/></span><div><strong>{money(coin)}</strong><small>{t(`錢箱還有 ${caps[i] - values[i]} 枚`, `${caps[i] - values[i]} left in the till`)}</small></div></div>{counter(i, money(coin))}</li>)}
            </ul><p className="total">{t("已選找零", "Selected change")} <output>{money(coinTotal(values))}</output></p></>}
          </> : <>
            {scenario.kind === "pick" && <div className="pick-list">
              <h2>{t("揀貨單", "Pick list")}</h2>
              <ul>{scenario.rows.filter((row) => row.target > 0).map((row) =>
                <li key={row.product}>{productName(row.product)} × {row.target}</li>)}</ul>
            </div>}
            {(scenario.kind !== "pick" || step === 1) && <ul className="exercise-list" aria-label={scenario.kind === "pick" ? t("可揀商品", "Items to pick from") : undefined}>
              {scenario.rows.map((row, i) => <li key={row.product}>
                <div className="item-info"><Merchandise index={row.product}/><div><strong>{productName(row.product)}</strong>
                  {scenario.kind !== "pick" && <small>{t(`需要 ${row.target} 件 · 原有 ${row.initial} 件`, `Need ${row.target} · Started with ${row.initial}`)}</small>}
                </div></div>
                {step === 1 && counter(i, productName(row.product))}
              </li>)}
            </ul>}
          </>}
          {step === 1 && <>
            <div className="feedback-region" role="status" aria-atomic="true">
              {feedback.length > 0 && <div className="error-note">
                <p><strong>{t("上次核對發現這些差異，可以調整後再核對。", "Here’s what the last check found. You can make changes and check again.")}</strong></p>
                <ul>{feedback.map((item) => <li key={item.index}>{feedbackText(item)}</li>)}</ul>
              </div>}
            </div>
            <button className="plain-button" type="button" aria-expanded={hint} aria-controls="practice-hint" onClick={() => {
              if (!hint && attempt.challenge === "unassisted") onUpdate({ ...attempt, challenge: "assisted" })
              setHint(!hint)
            }}><CircleHelp size={18}/>{hint ? t("收起提示", "Hide hint") : t("看提示", "Show hint")}</button>
            <p id="practice-hint" className="hint" hidden={!hint}>{local(language, info.hint)}</p>
          </>}
          <div className="actions">
            {step === 0 ? <button key="start" className="primary" type="button" onClick={() => toStep(1)}>{t("開始操作", "Start the task")}<ArrowRight size={18}/></button>
              : <><button key="check" className="primary" type="submit">{t("核對我的操作", "Check my work")}<Check size={18}/></button>
                <button className="secondary" type="button" onClick={() => toStep(0)}><ArrowLeft size={18}/>{t("回上一步", "Previous step")}</button></>}
          </div>
        </form>}
      </div>
    </div>
  </section>
}
