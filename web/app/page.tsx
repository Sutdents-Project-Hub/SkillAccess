"use client"

import Image from "next/image"
import { ArrowDown, ArrowRight, Check, ChevronRight, CircleHelp, ClipboardList, FileText, Languages, Settings2, Store, Volume2, VolumeX } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { focusContent } from "./navigation"
import { Exercise } from "./exercise"
import { TaskArt } from "./illustrations"
import { Portfolio } from "./portfolio"
import { Worksheet } from "./worksheet"
import { challengeOutcome, freshState, local, newAttempt, readState, recommendChallenge, saveAttempt, startChallenge, storageKey, taskIds, tasks, worksheetVariant, type State, type TaskId } from "../lib/practice"

type View = "home" | "practice" | "portfolio" | "worksheet"
type FocusOrigin = { y: number; id: string }

export default function Home() {
  const [state, setState] = useState(freshState)
  const [view, setView] = useState<View>("home")
  const [worksheet, setWorksheet] = useState<{ task: TaskId; variant: number; completionOrigin?: FocusOrigin }>({ task: taskIds[0], variant: 0 })
  const [storageFailed, setStorageFailed] = useState(false)
  const [ready, setReady] = useState(false)
  const [speechState, setSpeechState] = useState<"ready" | "unsupported" | "failed" | "speaking">("unsupported")
  const [confirmReset, setConfirmReset] = useState(false)
  const options = useRef<HTMLDialogElement>(null)
  const main = useRef<HTMLElement>(null)
  const library = useRef<HTMLElement>(null)
  const homeOrigin = useRef<FocusOrigin | null>(null)
  const speech = useRef<SpeechSynthesisUtterance | null>(null)
  const { language, attempt, records } = state
  const t = (zh: string, en: string) => local(language, [zh, en])
  const languageName = t("English", "繁體中文")
  const shortLanguageName = t("EN", "中文")
  const completed = new Set(records.map((record) => record.task))
  const resume = attempt && attempt.step < 2 ? attempt.task : taskIds.find((id) => state.drafts[id])
  const recommendation = attempt?.step === 2 ? recommendChallenge(attempt, records) : null
  const currentTask = resume ?? taskIds.find((id) => !completed.has(id)) ?? taskIds[0]

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        setState(readState(window.localStorage.getItem(storageKey)))
      } catch {
        setStorageFailed(true)
      }
      setReady(true)
    }, 0)
    return () => clearTimeout(timer)
  }, [])
  useEffect(() => {
    document.documentElement.lang = language === "zh" ? "zh-Hant" : "en"
  }, [language])
  useEffect(() => {
    document.documentElement.dataset.large = String(state.large)
    document.documentElement.dataset.contrast = String(state.contrast)
  }, [state.large, state.contrast])
  useEffect(() => {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) return
    const synthesizer = window.speechSynthesis
    const check = () => {
      const prefix = language === "zh" ? "zh" : "en"
      setSpeechState(synthesizer.getVoices().some((voice) => voice.localService && voice.lang.toLowerCase().startsWith(prefix)) ? "ready" : "unsupported")
    }
    const timer = window.setTimeout(check, 0)
    synthesizer.addEventListener("voiceschanged", check)
    return () => {
      clearTimeout(timer)
      synthesizer.removeEventListener("voiceschanged", check)
      speech.current = null
      synthesizer.cancel()
    }
  }, [language])

  function save(next: State) {
    setState(next)
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(next))
      setStorageFailed(false)
    } catch {
      setStorageFailed(true)
    }
  }
  function stopSpeech() {
    if (!speech.current) return
    speech.current = null
    window.speechSynthesis.cancel()
    setSpeechState("ready")
  }
  function speak(text: string) {
    if (speech.current) { stopSpeech(); return }
    if (speechState !== "ready") return
    try {
      const utterance = new SpeechSynthesisUtterance(text)
      const voices = window.speechSynthesis.getVoices().filter((voice) => voice.localService)
      utterance.lang = language === "zh" ? "zh-TW" : "en-US"
      utterance.voice = voices.find((voice) => voice.lang === utterance.lang) ?? voices.find((voice) => voice.lang.toLowerCase().startsWith(utterance.lang.slice(0, 2))) ?? null
      if (!utterance.voice) { setSpeechState("unsupported"); return }
      utterance.rate = .86
      speech.current = utterance
      const finish = (status: "ready" | "failed") => {
        if (speech.current !== utterance) return
        speech.current = null
        setSpeechState(status)
      }
      utterance.onend = () => finish("ready")
      utterance.onerror = () => finish("failed")
      setSpeechState("speaking")
      window.speechSynthesis.speak(utterance)
    } catch {
      speech.current = null
      setSpeechState("failed")
    }
  }
  function go(next: View, origin: FocusOrigin | null = null) {
    stopSpeech()
    if (next === view && next !== "practice") return
    if ((next === "portfolio" && view === "home") || (next === "home" && !origin)) homeOrigin.current = null
    setView(next)
    requestAnimationFrame(() => {
      if (origin) {
        window.scrollTo({ top: origin.y, behavior: "instant" })
        focusContent(document.getElementById(origin.id) ?? library.current?.querySelector("h2"), true)
      } else {
        focusContent(main.current?.querySelector("h1"))
      }
    })
  }
  function start(task: TaskId, sourceId = "start-practice") {
    if (view === "home") {
      homeOrigin.current = { y: window.scrollY, id: sourceId }
    }
    const next = state.drafts[task] ?? newAttempt(task, records)
    save(saveAttempt(state, next))
    go("practice")
  }
  function challenge() {
    if (!attempt || !recommendation) return
    save(saveAttempt(state, startChallenge(attempt.task, recommendation.variant)))
    go("practice")
  }
  function openWorksheet() {
    homeOrigin.current = { y: window.scrollY, id: "open-worksheet" }
    setWorksheet({ task: taskIds[0], variant: 0 })
    go("worksheet")
  }
  function openPracticeWorksheet() {
    if (!attempt || attempt.step !== 2) return
    setWorksheet({
      task: attempt.task,
      variant: worksheetVariant(attempt.task, attempt.variant, records),
      completionOrigin: { y: window.scrollY, id: "practice-worksheet" },
    })
    go("worksheet")
  }
  function complete() {
    if (!attempt || attempt.step !== 1) return
    stopSpeech()
    const outcome = challengeOutcome(attempt)
    save({
      ...saveAttempt(state, { ...attempt, step: 2 }),
      records: [{ task: attempt.task, variant: attempt.variant, values: attempt.values, at: new Date().toISOString(), ...(outcome && { outcome }) }, ...records],
      selected: state.selected.filter((task) => task !== attempt.task),
    })
  }
  function reset() {
    save(freshState())
    options.current?.close()
    go("home")
  }
  function speechButton(text: string) {
    if (speechState === "unsupported" || speechState === "failed") return <span className="speech-note" role="status"><VolumeX size={16}/>{speechState === "failed" ? t("朗讀失敗，可繼續閱讀畫面文字", "Read-aloud failed. Instructions are on screen.") : t("此裝置沒有可用的本機語音", "No local voice available on this device")}</span>
    return <button className="secondary speech-button" type="button" onClick={() => speak(text)}><Volume2 size={18}/>{speechState === "speaking" ? t("停止朗讀", "Stop reading") : t("朗讀指引", "Read aloud")}</button>
  }
  return <>
    <a className="skip" href="#main">{t("跳到主要內容", "Skip to main content")}</a>
    <header className="site-header"><div className="shell header-layout">
      <button type="button" className="brand" onClick={() => go("home", view === "worksheet" ? homeOrigin.current : null)} aria-label={t("SkillAccess 練習首頁", "SkillAccess practice home")}><span className="brand-icon"><Store size={23}/></span><span>Skill<span className="brand-accent">Access</span></span></button>
      <nav aria-label={t("主要導覽", "Main navigation")}>
        <button type="button" aria-current={view === "home" || view === "practice" ? "page" : undefined} onClick={() => go("home", view === "worksheet" ? homeOrigin.current : null)}>{t("門市練習", "Practice")}</button>
        <button type="button" aria-current={view === "portfolio" ? "page" : undefined} onClick={() => go("portfolio")}>{t("我的成果", "My work")}</button>
      </nav>
      <div className="header-tools">
        <button type="button" className="secondary language" lang={language === "zh" ? "en" : "zh-Hant"} aria-label={`${shortLanguageName} · ${languageName}`} onClick={() => save({ ...state, language: language === "zh" ? "en" : "zh" })}>
          <Languages size={18}/>
          <span className="language-full">{languageName}</span>
          <span className="language-short" aria-hidden="true">{shortLanguageName}</span>
        </button>
        <button type="button" className="icon-button settings-button" aria-label={t("學習設定", "Learning settings")} onClick={() => options.current?.showModal()}><Settings2 size={20}/></button>
      </div>
    </div></header>

    <main id="main" ref={main} className="shell" tabIndex={-1}>
      {storageFailed && view !== "worksheet" && <div className="storage-note" role="status">{t("此瀏覽器無法儲存。你仍可練習，關閉或重新整理頁面後這次的進度可能會消失。", "This browser can’t save changes. You can keep practicing, but this session’s progress may be lost when you close or reload the page.")}</div>}
      <div key={view} className="view-content" data-view={view}>
      {view === "home" && <>
        <section className="hero">
          <div className="hero-content">
            <p className="eyebrow"><Store size={17}/>{t("門市職務練習", "THE RETAIL PRACTICE SHOP")}</p>
            <h1 tabIndex={-1}>{t("門市技能，", "Learn the shop.")}<br/><span>{t("照自己的步調練。", "Find your pace.")}</span></h1>
            <p className="hero-description">{t("從揀貨到找零，一步一步完成門市小任務。練熟之後，把願意分享的成果帶走。", "From picking orders to making change, practice everyday retail tasks one step at a time. Share the work you choose.")}</p>
            <div className="hero-actions">
              <button type="button" id="start-practice" className="primary" disabled={!ready} onClick={() => start(currentTask)}>{resume ? t("繼續練習", "Resume practice") : t("開始練習", "Start practicing")}<ArrowRight size={19}/></button>
              <button type="button" className="plain-button" onClick={() => { library.current?.querySelector("h2")?.focus(); library.current?.scrollIntoView({ block: "start" }) }}>{t("選擇任務", "Choose a task")}<ArrowDown size={17}/></button>
            </div>
            <button type="button" id="open-worksheet" className="plain-button worksheet-entry" onClick={openWorksheet}><FileText size={18} aria-hidden="true"/>{t("離線實作單", "Offline worksheets")}</button>
          </div>
          <Image className="hero-art" src="/storefront.svg" alt={t("街角小店，珊瑚色遮陽篷下是擺滿商品的櫥窗。", "A corner shop with a coral awning and merchandise in the window.")} width={650} height={410} unoptimized preload/>
        </section>
        <section ref={library} className="library">
          <div className="library-intro">
            <div><h2 tabIndex={-1}>{t("選一個門市任務", "Choose a retail task")}</h2><p>{t("想從哪一項開始都可以。", "Start with whichever task you like.")}</p></div>
            <span className="progress"><ClipboardList size={18}/>{t(`已完成 ${completed.size}／5 項`, `${completed.size} of 5 complete`)}</span>
          </div>
          <ol className="task-list">
            {taskIds.map((id) => <li key={id}>
              <button type="button" disabled={!ready} id={`task-${id}`} className="task-control" onClick={() => start(id, `task-${id}`)}>
                <div className={`task-art art-${id}`}><TaskArt task={id}/></div>
                <span className="task-copy"><strong>{local(language, tasks[id].title)}</strong><small>{local(language, tasks[id].intro)}</small>
                  {completed.has(id) && <span className="done"><Check size={14}/>{t("已完成", "Complete")}</span>}
                  {state.drafts[id] && <span className="done">{t("可以繼續", "In progress")}</span>}</span>
                <ChevronRight className="task-arrow" size={20}/>
              </button>
            </li>)}
          </ol>
        </section>
      </>}
      {view === "practice" && attempt && <Exercise key={`${attempt.task}-${attempt.variant}`} attempt={attempt} language={language} simple={state.simple}
        onUpdate={(next) => { if (next.step !== attempt.step) stopSpeech(); save(saveAttempt(state, next)) }} onComplete={complete}
        onBack={() => go("home", homeOrigin.current)} recommendation={recommendation} onChallenge={challenge} onPortfolio={() => go("portfolio")}
        onWorksheet={openPracticeWorksheet} renderSpeech={speechButton}/>}
      {view === "portfolio" && <Portfolio state={state} update={save} onBack={() => go("home", homeOrigin.current)}/>}
      {view === "worksheet" && <Worksheet language={language} initialTask={worksheet.task} initialVariant={worksheet.variant}
        fromCompletion={Boolean(worksheet.completionOrigin)}
        onBack={() => worksheet.completionOrigin ? go("practice", worksheet.completionOrigin) : go("home", homeOrigin.current)}/>}
      </div>
    </main>
    <footer className="site-footer shell"><span>SkillAccess</span><span>NFTE Fifth Third Skills for Success</span></footer>
    <dialog ref={options} onClose={() => setConfirmReset(false)} aria-labelledby="settings-title">
      <div className="dialog-top"><h2 id="settings-title">{t("學習設定", "Learning settings")}</h2><button className="secondary" type="button" onClick={() => options.current?.close()}>{t("關閉", "Close")}</button></div>
      <p>{t("選擇讀起來舒服的方式。", "Choose how you’d like instructions to appear.")}</p>
      <div className="settings-options">
        {([["large", "放大文字", "Larger text"], ["contrast", "高對比", "High contrast"], ["simple", "簡明指引", "Shorter instructions"]] as const).map(([key, zh, en]) =>
          <label className="check-row" key={key}><input type="checkbox" checked={state[key]} onChange={(event) => save({ ...state, [key]: event.target.checked })}/>{t(zh, en)}</label>)}
      </div>
      <p className="help-note"><CircleHelp size={18}/>{t("進度與設定存在這個瀏覽器。已匯出的成果卡由你保管。", "Progress and preferences stay in this browser. You keep any exported work cards.")}</p>
      {confirmReset ? <section className="reset-confirm" aria-labelledby="reset-title">
        <h3 id="reset-title">{t("要清除所有進度和設定嗎？", "Clear all progress and settings?")}</h3>
        <div className="actions"><button className="danger" type="button" onClick={reset}>{t("確認清除", "Clear everything")}</button><button className="secondary" type="button" onClick={() => setConfirmReset(false)}>{t("取消", "Cancel")}</button></div>
      </section> : <button className="plain-button reset-trigger" type="button" onClick={() => setConfirmReset(true)}>{t("重設進度與設定", "Reset progress and settings")}</button>}
    </dialog>
  </>
}
