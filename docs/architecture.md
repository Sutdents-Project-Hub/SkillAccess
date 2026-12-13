# 系統架構與元件邊界

## 架構原則

- Repository 預設為單一 Git repository，只有根目錄可擁有 `.git/`。
- `web/`、`app/`、`cms/`、`backend/`、`worker/` 等 component 本身就是 framework root；manifest 與 lockfile 直接位於該目錄。
- 不建立 project-name 或 framework-name wrapper。跨 component 共用程式碼只有在至少兩個真實使用者存在時才放入 `packages/`。
- 未指定技術時採公司基線：Node.js 24 LTS、TypeScript、pnpm、Next.js、React Native with Expo、Payload CMS、NestJS 與 PostgreSQL。
- 學生因競賽、既有 starter、硬體、授權或團隊能力採不同技術時，以核准 Profile 記錄的選型為準。
- 本機 Docker Compose project 固定為 `skillaccess`。
- 主要 Compose 檔明確設定頂層 `name: skillaccess`，service 使用責任角色且原則上不設定 `container_name`。



## 已核准元件

- `web/`：Web 前端；framework=`Next.js`；package_manager=`pnpm`；technology_source=`specified`。

## 結構例外

無；使用公司固定 component root。

## 跨元件與信任邊界

- UI 可見性不是授權；秘密、資料庫、重要外部 API 與高風險操作由可信任的 backend／platform 邊界持有。
- 新增 component、改變 framework／runtime／package manager、移動責任或建立新的外部服務前，先更新本文件與 Profile 並取得批准。

## 專案限制

- 進度只存於本機，不收集個資或連接付費服務。

## Web 執行與資料

- Next.js App Router 產出靜態檔。情境資料、答案核對與成果呈現由瀏覽器執行，沒有伺服器 API 或帳號。
- `skillaccess.v1` 儲存語言、介面偏好、各任務的草稿、已完成紀錄及成果卡勾選。讀取時檢查欄位及操作紀錄，損壞內容會回到安全預設或被略過。新草稿可帶挑戰狀態和差異類型、品項，完成紀錄可帶挑戰結果。沿用同一儲存鍵，舊紀錄缺少的新欄位保持空白。
- 儲存不可用時，仍能在目前頁面完成操作並預覽成果。使用者透過確認對話框重設本機資料。
- 朗讀使用瀏覽器 Web Speech API，只使用裝置回報的本機語音。未提供本機語音時，指引以畫面文字呈現。
- 成果卡以瀏覽器列印功能匯出。`portfolio.tsx` 的 80 字自填偏好和分享許可只保留於元件狀態，與會保存的預設偏好分開。空白無法分享，修改即撤回許可，離開成果頁即清空。列印檔案由使用者自行保管。

## 核對、推薦與分享

`differences` 分別核對品項、數量、到期日位置及找零金額。頁面只在核對時呈現差異，最多保留上次核對結果。用來選題的差異只記類型和品項，在同一輪去重。推薦排除該職務已完成的題號，依能練到的差異類型數、對應品項數及循環題號順序選題。其他情境都完成後，改選下一題複習。

挑戰草稿在核對失敗或開啟提示時保存使用支持的狀態，重開後繼續沿用。只有通過核對的結果進入作品集。最新一筆會替換可分享的紀錄時，取消該職務原先的勾選。挑戰方式與下一步的分享選擇只在當前成果頁保留，改選紀錄時重新勾選。分享卡可呈現具體操作結果與同職務的下一個練習情境，核對差異留在當次練習。

## 離線實作單與進度

`web/app/worksheet.tsx` 使用 `web/lib/practice.ts` 的題目、日期與答案，在畫面切換任務及情境。找零在給定的錢箱數量內尋找一組可行組合。核對區平時收合，換題後重新收合，列印時完整顯示並附反摺線。

`scenarioFor` 保留各任務前 3 題，以固定規則產生第 4–12 題，相同編號在兩種語言與紙本皆可重現。`worksheetVariant` 從下一題開始找尚無線上完成紀錄的編號，若其餘題都做過就取下一題。預覽選題與返回位置只在記憶體保存。列印由瀏覽器處理，不傳送答案、工作偏好或成果。離線指已印出的實作單或另存的 PDF，網站未加入離線安裝功能。

`countScenarios` 從已驗證的線上紀錄計算每項任務相異的情境編號數，無須變更 `skillaccess.v1`。只有站內選擇區顯示涵蓋數，分享卡保留本人所勾選任務的最近一次紀錄。
