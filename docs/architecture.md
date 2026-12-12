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
- `skillaccess.v1` 儲存語言、介面偏好、各任務的草稿、已完成紀錄及成果卡勾選。讀取時檢查欄位及操作紀錄，損壞內容會回到安全預設或被略過。
- 儲存不可用時，仍能在目前頁面完成操作並預覽成果。使用者透過確認對話框重設本機資料。
- 朗讀使用瀏覽器 Web Speech API，只使用裝置回報的本機語音。未提供本機語音時，指引以畫面文字呈現。
- 成果卡以瀏覽器列印功能匯出，由使用者自行選擇儲存或分享。
