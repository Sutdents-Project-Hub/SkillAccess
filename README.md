# SkillAccess

[兩頁備賽報告 PDF](docs/brief.pdf) · [手機閱讀版](docs/brief.html) · [研究與驗證依據](docs/competition.md)

> 目前階段：競賽／展示｜部署：目前不部署

## 專案簡介

讓青年依偏好練習零售職務，整理可自行分享的工作成果。

本季對應 NFTE Fifth Third Bank Skills for Success Challenge。見[評分表、研究依據及送件清單](docs/competition.md)。

## 專案資訊

- Repository：`SkillAccess`
- Project slug：`skillaccess`
- 產品型態：`web`
- Bootstrap 模式：`scaffold`
- 技術政策：使用者未指定時採公司技術基線；已指定的學生選型以 Profile 為準。


## 命名對照

| 用途 | 名稱 |
|---|---|
| GitHub repository／本機根資料夾 | `SkillAccess` |
| Project slug | `skillaccess` |
| 本機 Docker Compose project | `skillaccess` |


- 主要 Compose 檔若存在，頂層固定為 `name: skillaccess`；service 使用責任角色，原則上不設定 `container_name`。



## 目標與主要功能

- 逐步操作揀貨、商品上架、盤點補貨、收銀找零與訂單核對，每項有 12 個編號情境。按核對才顯示各項差異，可修改後再次核對。
- 完成後優先推薦同一職務中能練到相近差異的新情境。可直接開始獨立挑戰，先自己操作，也可主動看提示。
- 可切換繁中／英文、大字、高對比及簡明指引。朗讀使用裝置可用的本機語音。
- 首頁的「離線實作單」可選任務、換情境，印出一頁 A4 或存成 PDF。用標籤、紙片或空盒練習，再展開反摺區核對答案。請先載入網站備妥教材。
- 「我的成果」顯示每種線上任務練過幾種情境。可選擇分享的最新操作紀錄、挑戰完成方式、下一步練習及工作支持偏好，列印或儲存為 PDF。實作單不計入完成紀錄。自填的支持偏好限 80 字，只在當前成果頁保留。勾選才印出，編輯後須再次勾選。

## 技術與元件

| 路徑 | 責任 | 技術 | 狀態 |
|---|---|---|---|
| `web` | Web 前端 | Next.js | 可在本機使用與靜態輸出 |

## 專案結構

- 新專案使用固定 component root；每個 component 本身就是 framework root，不再建立 project-name 或 framework-name wrapper。
- 目前只記錄已核准且實際需要的元件；不建立未使用的空資料夾。
- 每個獨立元件直接擁有自己的 manifest、lockfile、README、環境範例與框架慣例。

## 快速開始

安裝 Node.js 24 與 pnpm，從專案根目錄執行下列指令。

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

開啟 [本機練習站](http://localhost:4311/)。

## 測試與品質

在 `web/` 執行 `pnpm lint`、`pnpm typecheck`、`pnpm test` 與 `pnpm build`。桌機與手機的重現步驟見 [競賽與展示準備](docs/competition.md)。

## 環境變數與敏感資訊

練習進度與偏好保存在目前瀏覽器。專案可免登入使用，無需環境變數或 API key。

## 練習素材與適用範圍

- 揀貨、上架、補貨與核對參考庫存及訂單職務的活動描述。情境中的商品、庫存與訂單為自行設計的練習資料。[O*NET Stockers and Order Fillers](https://www.onetonline.org/link/summary/53-7065.00)
- 找零參考收銀員處理支付與找零的活動，採新台幣流通硬幣面額。[O*NET Cashiers](https://www.onetonline.org/link/summary/41-2011.00) · [中央銀行流通貨幣](https://museum.cbc.gov.tw/web/en-us/circulation/currency)
- 逐步引導、清楚文字、可回復操作參考認知可及性指引。成果卡呈現本站的操作紀錄與自選偏好，適合練習回顧與自主分享。[W3C Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/)
- 店舖與商品插畫為專案原創 SVG，介面圖示使用 [Lucide](https://lucide.dev/license)。

## 部署狀態

目前狀態：目前不部署。只有在設定與流程實際驗證後，才補上平台、base directory、build/start command、port、healthcheck、資料與回滾方式。

## Git 與版本控制

- Repository 名稱：`SkillAccess`
- 全新專案由初始化器建立本機 `main` branch，並在安全掃描後以 `chore(init): 初始化學生專案結構` 提交本次初始化產物。
- 既有 Git repository 保留原 branch 與歷史，不自動 commit。
- 初始化不設定 `user.name`／`user.email`，不建立 remote，也不 push；後續 Git 操作遵守 [AGENTS.md](AGENTS.md)。
- 後續操作先以 `git remote -v` 判斷本機或遠端模式；只要求 commit 時維持目前分支，獲准合併並驗證 `main` 後才安全關閉已完整合併的任務 branch。

## 文件索引

- [專案 Profile](docs/project-profile.md)
- [系統架構與元件邊界](docs/architecture.md)
- [專案範圍與驗收](docs/project-overview.md)
- [競賽研究、展示流程與送件清單](docs/competition.md)
- [web 元件說明](web/README.md)

## 維護與交接

- 開發規則與變更分類請見 [AGENTS.md](AGENTS.md)。
- 功能、架構、指令、環境變數、資料、測試、部署、競賽內容或限制改變時，在同一任務同步更新擁有該事實的 README／`docs/`／元件文件；文件同步是完成條件。
- 優先維護既有權威文件，不為了形式建立空文件；若沒有文件需要變更，完成回報需說明理由。
- LICENSE、資料集、模型與素材授權須依作者、學校及競賽規則確認，不由初始化工具自行決定。
