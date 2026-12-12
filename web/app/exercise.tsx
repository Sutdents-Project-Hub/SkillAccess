"use client"

import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Check, CircleHelp, Coins, FileText, Minus, Plus } from "lucide-react"
import { useRef, useState } from "react"
import { focusContent } from "./navigation"
import { Merchandise, TaskArt } from "./illustrations"
import { coinTotal, coins, formatExpiry, limits, local, products, scenarioFor, tasks, validate, type Attempt, type Language } from "../lib/practice"

type Props = {
  attempt: Attempt; language: Language; simple: boolean
  onUpdate: (attempt: Attempt) => void; onComplete: () => void
  onBack: () => void; onReplay: () => void; onPortfolio: () => void; onWorksheet: () => void
  renderSpeech: (text: string) => React.ReactNode
}

export function Exercise({ attempt, language, simple, onUpdate, onComplete, onBack, onReplay, onPortfolio, onWorksheet, renderSpeech }: Props) {
  const t = (zh: string, en: string) => local(language, [zh, en])
  const { task, step, values, variant } = attempt
  const info = tasks[task]
  const scenario = scenarioFor(task, variant)
  const caps = limits(scenario)
  const [feedback, setFeedback] = useState<number[]>([])
  const [hint, setHint] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const money = (amount: number) => `NT$${amount}`

  function update(next: Attempt) {
    setFeedback([])
    onUpdate(next)
  }
  function toStep(next: 0 | 1) {
    setHint(false)
    update({ ...attempt, step: next })
    requestAnimationFrame(() => focusContent(heading.current))
  }
  function adjust(index: number, change: number) {
    const next = values.map((value, i) => i === index ? Math.max(0, Math.min(caps[i], value + change)) : value)
    update({ ...attempt, values: next })
  }
  function move(index: number, change: number) {
    const next = [...values]
    const target = index + change
    if (target < 0 || target >= next.length) return
    next[index] = values[target]
    next[target] = values[index]
    update({ ...attempt, values: next })
    requestAnimationFrame(() => focusContent(document.getElementById(`shelf-${next[target]}-${target === 0 || target === next.length - 1 ? -change : change}`)))
  }
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const errors = validate(scenario, values)
    setFeedback(errors)
    if (errors.length) return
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
    : scenario.rows.map((row) => {
      const target = t(`${productName(row.product)}，需要 ${row.target} 件`, `${productName(row.product)}, need ${row.target}`)
      return scenario.kind === "pick" ? target : `${target}，${t(`目前 ${row.initial} 件`, `currently ${row.initial}`)}`
    }).join("。")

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
            <p className="eyebrow">{step === 2 ? t("已完成", "COMPLETE") : t(`步驟 ${step + 1}／2`, `STEP ${step + 1} OF 2`)}</p>
            <h1 tabIndex={-1} ref={heading}>{stepTitle}</h1>
          </div>
          {step !== 2 && renderSpeech(`${stepTitle}。 ${speechDetail}`)}
        </div>
        {step === 2 ? <div className="completion">
          <p>{local(language, info.proof)}{t("。這次操作已存進我的成果。", ". This attempt was added to My work.")}</p>
          <div className="actions"><button className="primary" onClick={onPortfolio}>{t("查看我的成果", "View my work")}<ArrowRight size={18}/></button>
          <button className="secondary" onClick={onReplay}>{t("挑戰下一個情境", "Try the next scenario")}</button>
          <button id="practice-worksheet" className="secondary" onClick={onWorksheet}><FileText size={18} aria-hidden="true"/>{t("換一題做紙本實作", "Try another scenario on paper")}</button></div>
        </div> : <form onSubmit={submit}>
          {!simple && <p className="work-intro">{step === 0 ? t("先看看這次會用到的資料。準備好就繼續。", "Look over the information and continue when you’re ready.") : t("照情境調整內容，準備好再核對。", "Make your changes, then check your work when you’re ready.")}</p>}
          {scenario.kind === "shelf" ? <ol className="exercise-list" aria-label={step === 0 ? t("商品日期", "Product dates") : t("由前到後的排序", "Shelf order from front to back")}>
            {(step === 0 ? scenario.labels.map((_, i) => i) : values).map((index, position) => <li className={feedback.includes(position) ? "needs-change" : ""} key={index}>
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
          </> : <ul className="exercise-list">
            {scenario.rows.map((row, i) => <li key={row.product} className={feedback.includes(i) ? "needs-change" : ""}>
              <div className="item-info"><Merchandise index={row.product}/><div><strong>{productName(row.product)}</strong><small>{t(`需要 ${row.target} 件`, `Need ${row.target}`)}{scenario.kind !== "pick" && ` · ${t(`原有 ${row.initial} 件`, `Started with ${row.initial}`)}`}</small></div></div>
              {step === 1 && counter(i, productName(row.product))}
            </li>)}
          </ul>}
          {step === 1 && <>
            <div className="feedback-region" role="status">
              {feedback.length > 0 && <p className="error-note">{scenario.kind === "change"
                ? coinTotal(values) < scenario.paid - scenario.price ? t("找零還少了一些。再加一些硬幣。", "There’s too little change. Add some more coins.") : t("找零多了一些。拿回一些硬幣。", "There’s too much change. Remove some coins.")
                : scenario.kind === "shelf" ? t("有商品需要換位置。從最早到期的商品開始排。", "Some items need to move. Start with the earliest expiry date.")
                : feedback.map((index) => {
                  const row = scenario.rows[index]
                  const quantity = values[index] + (scenario.kind === "stock" ? row.initial : 0)
                  return t(`${productName(row.product)}${quantity < row.target ? "還少" : "多了"} ${Math.abs(row.target - quantity)} 件。`, `${productName(row.product)}: ${Math.abs(row.target - quantity)} ${quantity < row.target ? "too few" : "too many"}.`)
                }).join(" ")}</p>}
            </div>
            <button className="plain-button" type="button" aria-expanded={hint} aria-controls="practice-hint" onClick={() => setHint(!hint)}><CircleHelp size={18}/>{hint ? t("收起提示", "Hide hint") : t("看提示", "Show hint")}</button>
            <p id="practice-hint" className="hint" hidden={!hint}>{local(language, info.hint)}</p>
          </>}
          <div className="actions">
            {step === 0 ? <button className="primary" type="button" onClick={() => toStep(1)}>{t("開始操作", "Start the task")}<ArrowRight size={18}/></button>
              : <><button className="primary" type="submit">{t("核對我的操作", "Check my work")}<Check size={18}/></button>
                <button className="secondary" type="button" onClick={() => toStep(0)}><ArrowLeft size={18}/>{t("回上一步", "Previous step")}</button></>}
          </div>
        </form>}
      </div>
    </div>
  </section>
}
