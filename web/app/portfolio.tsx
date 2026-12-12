import { ArrowRight, FileCheck2, Printer } from "lucide-react"
import { coins, countScenarios, local, products, scenarioFor, support, taskIds, tasks, variantCount, type Language, type RecordItem, type State } from "../lib/practice"

function detail(record: RecordItem, language: Language) {
  const t = (zh: string, en: string) => local(language, [zh, en])
  const scenario = scenarioFor(record.task, record.variant)
  if (scenario.kind === "shelf") return record.values.map((index) => scenario.labels[index]).join(" → ")
  if (scenario.kind === "change") return t("找零 ", "Change ") + `NT$${scenario.paid - scenario.price} · ` + record.values.flatMap((count, index) => count ? [`NT$${coins[index]} × ${count}`] : []).join(" + ")
  return scenario.rows.map((row, i) => `${local(language, products[row.product])} × ${record.values[i]}`).join(" · ")
}

export function Portfolio({ state, update, onBack }: { state: State; update: (state: State) => void; onBack: () => void }) {
  const { language, records, selected, support: preferences } = state
  const t = (zh: string, en: string) => local(language, [zh, en])
  const latest = taskIds.flatMap((task) => records.find((entry) => entry.task === task) ?? [])
  const included = latest.filter((entry) => selected.includes(entry.task))
  const format = new Intl.DateTimeFormat(language === "zh" ? "zh-TW" : "en", { dateStyle: "medium" })
  return <section className="portfolio">
    <div className="page-intro no-print"><p className="eyebrow">{t("練習作品集", "PRACTICE PORTFOLIO")}</p>
      <h1 tabIndex={-1}>{t("我的成果", "My work")}</h1>
      <p>{t("選擇想分享的練習紀錄和工作支持偏好，再列印或存成 PDF。", "Choose the practice records and work preferences to share, then print or save as a PDF.")}</p>
    </div>
    <div className="portfolio-layout">
      <div className="portfolio-controls no-print">
        <fieldset>
          <legend>{t("練習紀錄", "Practice records")}</legend>
          {latest.length === 0 ? <div className="empty"><p>{t("完成一項練習後，這裡就會出現紀錄。", "Your first record will appear here after you complete a task.")}</p>
            <button type="button" className="secondary" onClick={onBack}>{t("去練習", "Go to practice")}<ArrowRight size={18}/></button></div>
          : latest.map((entry) => <label className="check-row" key={entry.task}><input type="checkbox" checked={selected.includes(entry.task)} onChange={(e) => update({ ...state, selected: e.target.checked ? [...selected, entry.task] : selected.filter((id) => id !== entry.task) })}/>
            <span><strong>{local(language, tasks[entry.task].title)}</strong><small>{t(`最近一次：情境 ${entry.variant + 1}`, `Latest: Scenario ${entry.variant + 1}`)} · {format.format(new Date(entry.at))}</small>
              <small>{t(`已練 ${countScenarios(records, entry.task)}／${variantCount} 種情境`, `${countScenarios(records, entry.task)} of ${variantCount} scenarios practiced`)}</small></span>
          </label>)}
          {latest.length > 0 && <p className="field-note">{t("每個項目會帶入最近一次完成的紀錄。完成練習後可以換個情境再練。", "Each selected task includes its most recent completion. After finishing a task, you can try another scenario.")}</p>}
        </fieldset>
        <fieldset>
          <legend>{t("願意分享的工作支持偏好", "Work preferences to share")}</legend>
          {support.map((option, i) => <label className="check-row" key={i}><input type="checkbox" checked={preferences.includes(i)} onChange={(e) => update({ ...state, support: e.target.checked ? [...preferences, i] : preferences.filter((id) => id !== i) })}/>{local(language, option)}</label>)}
        </fieldset>
      </div>
      <div className="preview">
        <div className="preview-toolbar no-print">
          <span>{t("成果卡預覽", "Work card preview")}</span>
          <button type="button" className="primary" disabled={!included.length && !preferences.length} onClick={() => window.print()}><Printer size={18}/>{t("列印／存成 PDF", "Print / Save PDF")}</button>
        </div>
        <article className="work-card">
          <div className="card-top"><FileCheck2 size={30}/><span>SkillAccess</span></div>
          <h2>{t("我的門市練習紀錄", "My retail practice record")}</h2>
          <p>{t("由我選擇要分享的內容。", "Selected by me to share.")}</p>
          {!included.length && !preferences.length && <div className="preview-empty">{t("勾選想分享的內容，即可預覽成果卡。", "Select something to share to preview your work card.")}</div>}
          {included.length > 0 && <ul className="card-results">{included.map((entry) => <li key={entry.task}>
            <h3>{local(language, tasks[entry.task].title)}</h3>
            <p>{local(language, tasks[entry.task].proof)}</p>
            <p className="proof-detail">{detail(entry, language)}</p>
            <small>{t(`情境 ${entry.variant + 1}`, `Scenario ${entry.variant + 1}`)} · {format.format(new Date(entry.at))}</small>
          </li>)}</ul>}
          {preferences.length > 0 && <section className="card-preferences"><h3>{t("這些方式能幫我工作", "What helps me at work")}</h3><ul>{support.flatMap((option, index) => preferences.includes(index) ? [<li key={index}>{local(language, option)}</li>] : [])}</ul></section>}
          <footer>{t("SkillAccess 練習情境 · 操作紀錄與自選偏好", "SkillAccess practice scenarios · Task records and self-selected preferences")}</footer>
        </article>
      </div>
    </div>
  </section>
}
