import { ArrowLeft, ChevronDown, FileText, Printer, RefreshCw } from "lucide-react"
import { useState } from "react"
import { coins, formatExpiry, local, products, scenarioFor, taskIds, tasks, variantCount, worksheetAnswer, type Copy, type Language, type TaskId } from "../lib/practice"

const instructions: Record<TaskId, [Copy, Copy]> = {
  pick: [
    ["用便條把文具、積木或空盒標成清單上的商品。準備一個空籃，也可以在桌上圈出一個區域。", "Label pencils, blocks or empty boxes as the products on the list. Use an empty basket or mark out a space on a table."],
    ["照揀貨單把商品放進籃子。數一數每種商品，記下籃裡的件數。", "Pack the basket using the pick list. Count each product and write down how many you packed."],
  ],
  shelf: [
    ["找三個空盒或三張紙片，分別貼上表中的到期日。在桌上標出貨架的前端。", "Label three empty boxes or slips of paper with the dates in the table. Mark the front of your shelf on the table."],
    ["把商品從前到後排好，讓最早到期的放在最前面。記下排好的日期順序。", "Put the item that expires first at the front of the shelf. Write down the dates in order from front to back."],
  ],
  stock: [
    ["用文具、積木或紙片代表商品。在桌上分出貨架和庫房，按表上的架上件數擺好。其餘商品放庫房。", "Use classroom objects or slips of paper as products. Mark a shelf and a stockroom on a table. Put the starting quantities on the shelf and keep extras in the stockroom."],
    ["從庫房搬貨，直到架上各品項都達到目標。記下各品項補了幾件。", "Move products from the stockroom until each shelf count matches its target. Write down how many of each product you added."],
  ],
  change: [
    ["剪幾張小紙片，寫上面額，依照表中的數量做成錢箱裡的代幣。", "Make paper money for your till. Use slips of paper labeled with each value and make the number shown in the table."],
    ["從付款金額減去售價，再從錢箱數出找零。記下找零總額及用了哪些面額、各幾枚。", "Subtract the price from the amount paid. Count out the change from your till, then write down the total and how many of each value you used."],
  ],
  check: [
    ["在文具、積木或紙片上標出品項。按出貨籃的件數先擺好，另外留一些備用。", "Label classroom objects or slips of paper as products. Set out the packed quantities in a basket and keep a few extras nearby."],
    ["逐項比較訂單和出貨籃。缺的補上，多的拿出來，數量相同就保留。記下每項怎麼調整。", "Compare the order with what’s packed. Add missing items, take out extras and leave matching quantities alone. Write down what you changed."],
  ],
}

function PromptTable({ title, headers, rows }: { title: string; headers: string[]; rows: (string | number)[][] }) {
  return <table className="sheet-table">
    <caption>{title}</caption>
    <thead><tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr></thead>
    <tbody>{rows.map(([name, ...rest]) => <tr key={name}>
      <th scope="row">{name}</th>{rest.map((value, i) => <td key={i}>{value}</td>)}
    </tr>)}</tbody>
  </table>
}

function WorksheetPreview({ task, variant, language }: { task: TaskId; variant: number; language: Language }) {
  const [revealed, setRevealed] = useState(false)
  const t = (zh: string, en: string) => local(language, [zh, en])
  const scenario = scenarioFor(task, variant)
  const productName = (index: number) => local(language, products[index])
  const date = (value: string) => formatExpiry(language, value)
  const money = (amount: number) => `NT$${amount}`
  const productHeader = t("商品", "Product")
  const units = (amount: number) => t(`${amount} 件`, amount === 1 ? "1 item" : `${amount} items`)
  let prompt
  let writeLabels: string[]
  let checks: string[]

  if (scenario.kind === "shelf") {
    prompt = <PromptTable title={t("手上的商品", "Items to arrange")} headers={[productHeader, t("到期日", "Expiry date")]}
      rows={scenario.labels.map((value, i) => [`${productName(scenario.product)} ${i + 1}`, date(value)])}/>
    writeLabels = [t("最前面", "Front"), t("中間", "Middle"), t("最後面", "Back")]
    checks = [worksheetAnswer(scenario).map((index) => date(scenario.labels[index])).join(" → ")]
  } else if (scenario.kind === "change") {
    prompt = <>
      <dl className="sheet-receipt" aria-label={t("收據", "Receipt")}>
        <div><dt>{t("售價", "Price")}</dt><dd>{money(scenario.price)}</dd></div>
        <div><dt>{t("客人付款", "Paid")}</dt><dd>{money(scenario.paid)}</dd></div>
      </dl>
      <PromptTable title={t("錢箱", "Till")} headers={[t("面額", "Coin value"), t("可用枚數", "Coins available")]}
        rows={coins.map((coin, i) => [money(coin), scenario.available[i]])}/>
    </>
    writeLabels = [t("找零總額", "Total change"), t("面額及枚數", "Coin values and counts")]
    const total = money(scenario.paid - scenario.price)
    const example = worksheetAnswer(scenario)?.flatMap((count, index) => count ? [`${money(coins[index])} × ${count}`] : []).join(" + ")
    checks = [t(`找零總額 ${total}`, `Total change ${total}`)]
    if (example) checks.push(t(`其中一種找法是 ${example}。只要總額相同、硬幣沒有超過錢箱存量，其他組合也可以。`, `One way is ${example}. Any combination works if it adds up to the same amount and uses only coins in the till.`))
  } else {
    const { kind, rows } = scenario
    const headings = kind === "pick" ? [productHeader, t("訂單件數", "Order qty")]
      : kind === "stock" ? [productHeader, t("架上件數", "On shelf"), t("目標件數", "Target qty")]
      : [productHeader, t("訂單件數", "Order qty"), t("籃裡件數", "Packed qty")]
    prompt = <PromptTable title={kind === "pick" ? t("揀貨單", "Pick list") : kind === "stock" ? t("庫存表", "Inventory list") : t("訂單與出貨籃", "Order and basket")}
      headers={headings} rows={rows.map(({ product, target, initial }) => [productName(product), ...(kind === "pick" ? [target] : kind === "stock" ? [initial, target] : [target, initial])])}/>
    writeLabels = rows.map((row) => productName(row.product))
    const answer = worksheetAnswer(scenario)
    checks = rows.map((row, i) => {
      const amount = answer[i]
      if (kind === "stock") return t(`${writeLabels[i]}，補 ${units(amount)}`, `${writeLabels[i]} · add ${units(amount)}`)
      if (kind === "pick") return `${writeLabels[i]} · ${units(amount)}`
      const delta = amount - row.initial
      const adjustment = delta > 0 ? t(`補 ${units(delta)}`, `add ${units(delta)}`)
        : delta < 0 ? t(`拿出 ${units(-delta)}`, `remove ${units(-delta)}`) : t("保留原數量", "leave as is")
      return t(`${writeLabels[i]}，${adjustment}（最後 ${units(amount)}）`, `${writeLabels[i]} · ${adjustment} (${units(amount)} after checking)`)
    })
  }

  return <article className="worksheet-sheet" aria-labelledby="sheet-title">
    <header className="sheet-heading">
      <p><span>SkillAccess</span> · {t(`情境 ${variant + 1}`, `Scenario ${variant + 1}`)}</p>
      <h2 id="sheet-title">{local(language, tasks[task].title)}</h2>
      <p>{local(language, tasks[task].intro)}</p>
    </header>
    <section className="sheet-steps" aria-labelledby="sheet-steps">
      <h3 id="sheet-steps">{t("動手做", "Hands-on steps")}</h3>
      <ol>{instructions[task].map((step) => <li key={step[0]}>{local(language, step)}</li>)}</ol>
    </section>
    <div className="sheet-data">{prompt}</div>
    <section className="sheet-writing" aria-labelledby="sheet-write">
      <h3 id="sheet-write">{t("記下你的結果", "Write down your result")}</h3>
      <ul>{writeLabels.map((label) => <li key={label}><span>{label}</span><span className="writing-line" aria-hidden="true"/></li>)}</ul>
    </section>
    <section className="sheet-check" aria-labelledby="sheet-check-title">
      <p className="sheet-fold">{t("沿虛線向後反摺，遮住答案", "Fold back along the dashed line to hide the answers")}</p>
      <div className="sheet-check-heading">
        <h3 id="sheet-check-title">{t("自己核對", "Check your work")}</h3>
        <button type="button" className="secondary no-print" aria-expanded={revealed} aria-controls="worksheet-answers" onClick={() => setRevealed(!revealed)}>
          {revealed ? t("收起答案", "Hide answers") : t("揭曉答案", "Reveal answers")}<ChevronDown size={17} aria-hidden="true"/>
        </button>
      </div>
      <div className="sheet-answers" id="worksheet-answers" data-revealed={revealed}>
        <ul>{checks.map((check) => <li key={check}>{check}</li>)}</ul>
        <p>{local(language, tasks[task].hint)}</p>
      </div>
    </section>
  </article>
}

export function Worksheet({ language, initialTask, initialVariant, fromCompletion, onBack }: {
  language: Language; initialTask: TaskId; initialVariant: number; fromCompletion: boolean; onBack: () => void
}) {
  const [task, setTask] = useState(initialTask)
  const [variant, setVariant] = useState(initialVariant)
  const t = (zh: string, en: string) => local(language, [zh, en])
  return <section className="worksheet">
    <div className="worksheet-intro no-print">
      <button className="back-button" type="button" onClick={onBack}><ArrowLeft size={18} aria-hidden="true"/>{fromCompletion
        ? t("返回練習完成頁", "Back to completed practice")
        : t("返回練習首頁", "Back to practice home")}</button>
      <h1 tabIndex={-1}>{t("離線實作單", "Offline worksheets")}</h1>
      <p>{t("用手邊的物品練習門市工作。選一個任務，預覽後列印一張 A4，或存成 PDF 帶著做。", "Practice retail tasks with what you have on hand. Pick a task and preview it, then print one A4 sheet or save it as a PDF to use offline.")}</p>
      <p>{t("紙本實作不會加入線上練習紀錄。", "Paper practice doesn’t add to your online records.")}</p>
    </div>
    <div className="worksheet-toolbar no-print">
      <div className="worksheet-picker">
        <label htmlFor="worksheet-task">{t("門市任務", "Retail task")}</label>
        <select id="worksheet-task" value={task} onChange={(event) => { setTask(event.target.value as TaskId); setVariant(0) }}>
          {taskIds.map((id) => <option key={id} value={id}>{local(language, tasks[id].title)}</option>)}
        </select>
      </div>
      <div className="worksheet-picker worksheet-scenario-picker">
        <label htmlFor="worksheet-scenario">{t("情境編號", "Scenario number")}</label>
        <select id="worksheet-scenario" value={variant} onChange={(event) => setVariant(Number(event.target.value))}>
          {Array.from({ length: variantCount }, (_, i) => <option key={i} value={i}>{i + 1}</option>)}
        </select>
      </div>
      <button type="button" className="secondary" onClick={() => setVariant((current) => (current + 1) % variantCount)}><RefreshCw size={17} aria-hidden="true"/>{t("換個情境", "Next scenario")}</button>
      <button type="button" className="primary" onClick={() => window.print()}><Printer size={18} aria-hidden="true"/>{t("列印／存成 PDF", "Print / Save PDF")}</button>
    </div>
    <p className="worksheet-preview-note no-print" role="status"><FileText size={17} aria-hidden="true"/>{t(
      `${local(language, tasks[task].title)} · 情境 ${variant + 1} · 1 張 A4`,
      `${local(language, tasks[task].title)} · Scenario ${variant + 1} · 1 A4 page`,
    )}</p>
    <WorksheetPreview key={`${task}-${variant}`} task={task} variant={variant} language={language}/>
  </section>
}
