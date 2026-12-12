import { ArrowRight, FileCheck2, Printer } from "lucide-react"
import { useEffect, useState } from "react"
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
  const [sentence, setSentence] = useState("")
  const [shareSentence, setShareSentence] = useState(false)
  const t = (zh: string, en: string) => local(language, [zh, en])
  const latest = taskIds.flatMap((task) => records.find((entry) => entry.task === task) ?? [])
  const included = latest.filter((entry) => selected.includes(entry.task))
  const customPreference = shareSentence ? sentence.trim() : ""
  const hasPreferences = preferences.length > 0 || Boolean(customPreference)
  const hasContent = included.length > 0 || hasPreferences
  const format = new Intl.DateTimeFormat(language === "zh" ? "zh-TW" : "en", { dateStyle: "medium" })
  useEffect(() => {
    function clearOnRestore(event: PageTransitionEvent) {
      if (!event.persisted) return
      setSentence("")
      setShareSentence(false)
    }
    window.addEventListener("pageshow", clearOnRestore)
    return () => window.removeEventListener("pageshow", clearOnRestore)
  }, [])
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
          <div className="custom-preference">
            <label htmlFor="support-sentence">{t("自己寫一句（選填）", "Write your own sentence (optional)")}</label>
            <p className="field-note" id="support-sentence-note">{t(
              "最多 80 字。請勿填寫姓名、診斷或其他私密資料。離開這一頁或重設時，這句話會清空。",
              "Up to 80 characters. Leave out names, diagnoses and other private details. This sentence clears when you leave this page or reset.",
            )}</p>
            <textarea id="support-sentence" rows={3} maxLength={80} autoComplete="off" aria-describedby="support-sentence-note"
              placeholder={t("例如：先讓我讀完訂單再說明。", "Example: Let me finish reading the order before explaining it.")}
              value={sentence} onChange={(event) => { setSentence(event.target.value); setShareSentence(false) }}/>
            <label className="check-row"><input type="checkbox" disabled={!sentence.trim()} checked={shareSentence}
              aria-describedby="support-share-note" onChange={(event) => setShareSentence(event.target.checked)}/>
              {t("把這句話放進成果卡", "Include this sentence on my work card")}
            </label>
            <p className="field-note" id="support-share-note">{t("修改文字後，請重新勾選才會分享。", "If you edit the sentence, select it again to share it.")}</p>
          </div>
        </fieldset>
      </div>
      <div className="preview">
        <div className="preview-toolbar no-print">
          <span>{t("成果卡預覽", "Work card preview")}</span>
          <button type="button" className="primary" disabled={!hasContent} onClick={() => window.print()}><Printer size={18}/>{t("列印／存成 PDF", "Print / Save PDF")}</button>
        </div>
        <article className="work-card">
          <div className="card-top"><FileCheck2 size={30}/><span>SkillAccess</span></div>
          <h2>{t("我的門市練習紀錄", "My retail practice record")}</h2>
          <p>{t("由我選擇要分享的內容。", "Selected by me to share.")}</p>
          {!hasContent && <div className="preview-empty">{t("勾選想分享的內容，即可預覽成果卡。", "Select something to share to preview your work card.")}</div>}
          {included.length > 0 && <ul className="card-results">{included.map((entry) => <li key={entry.task}>
            <h3>{local(language, tasks[entry.task].title)}</h3>
            <p>{local(language, tasks[entry.task].proof)}</p>
            <p className="proof-detail">{detail(entry, language)}</p>
            <small>{t(`情境 ${entry.variant + 1}`, `Scenario ${entry.variant + 1}`)} · {format.format(new Date(entry.at))}</small>
          </li>)}</ul>}
          {hasPreferences && <section className="card-preferences"><h3>{t("這些方式能幫我工作", "What helps me at work")}</h3><ul>
            {support.flatMap((option, index) => preferences.includes(index) ? [<li key={index}>{local(language, option)}</li>] : [])}
            {customPreference && <li>{customPreference}</li>}
          </ul></section>}
          <footer>{t("SkillAccess 練習情境 · 操作紀錄與自選偏好", "SkillAccess practice scenarios · Task records and self-selected preferences")}</footer>
        </article>
      </div>
    </div>
  </section>
}
