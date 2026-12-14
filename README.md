<p align="center">
  <img src="docs/logo.png" width="200" alt="SkillAccess · Skills Without Barriers">
</p>

# SkillAccess

**讓第一次到門市工作的青年，按自己的步調練習。**

已完成 NFTE World Series of Innovation 2026–2027（Impact League）報名<br>
Fifth Third Bank Skills for Success Challenge · SDG 4 優質教育

[閱讀兩頁專題介紹（PDF）](docs/brief.pdf)

## 拿了三件，怎麼還是送錯貨？

訂單上寫著兩瓶燕麥奶和一罐草莓果醬。購物籃裡有兩瓶燕麥奶和一瓶檸檬汽水。總共都是三件，光數件數就會漏掉問題。

SkillAccess 讓學員先自己試，再逐項核對。畫面會指出少了果醬、多了汽水。修正後，學員可以換一張訂單，用不同商品再試一次。

## 從螢幕練習，到自己說出需要的協助

- **照自己的方式讀題**　準備實習的青年，包括有身心障礙或不同學習需求的學員，可以放大文字、提高對比，或使用裝置的語音朗讀。
- **把練習搬到桌上**　揀貨、上架、補貨、找零和訂單核對各有 12 題。印出實作單，摺起答案，就能拿家中物品練習換單。
- **自己選擇分享什麼**　學員可以挑選練習成果，也可以加上一句希望得到的協助，例如「請先示範一次，再讓我自己試」。

> **和孩子聊聊**　如果換了一張新訂單，你會怎麼檢查，才不會被相同的總件數騙過？

## 成果由誰看見？

進度保存在目前的瀏覽器。自填的支持偏好只留在當次成果頁，勾選後才會印在成果卡上，離開頁面就會清除。成果卡不會自動傳給老師或雇主，也不代表職能認證。

## 進一步了解

目前提供繁體中文與英文的網站原型，可在電腦本機執行，尚未公開部署。兩頁介紹可直接閱讀，當中的試辦規劃尚未經實地驗證。

[專題研究與試辦設計](docs/competition.md) · [功能與驗證範圍](docs/project-overview.md) · [離線閱讀版（下載 HTML 後開啟）](docs/brief.html)

<details>
<summary>開發與維護說明</summary>

使用 Node.js 24、pnpm 11.16.0 和 Next.js。從專案根目錄執行以下指令，無需設定環境變數或 API 金鑰。

```sh
cd web
pnpm install --frozen-lockfile
pnpm dev
```

啟動後開啟 <http://localhost:4311>。在 `web/` 執行以下檢查，靜態網站會輸出至 `web/out/`。

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

[網站說明](web/README.md) · [系統架構](docs/architecture.md) · [專案設定](docs/project-profile.md) · [協作規則](AGENTS.md)

### 練習素材與適用範圍

- 揀貨、上架、補貨與核對參考庫存及訂單職務的活動描述。情境中的商品、庫存與訂單為自行設計的練習資料。[O*NET Stockers and Order Fillers](https://www.onetonline.org/link/summary/53-7065.00)
- 找零參考收銀員處理支付與找零的活動，採新台幣流通硬幣面額。[O*NET Cashiers](https://www.onetonline.org/link/summary/41-2011.00) · [中央銀行流通貨幣](https://museum.cbc.gov.tw/web/en-us/circulation/currency)
- 逐步引導、清楚文字、可回復操作參考認知可及性指引。成果卡呈現本站的操作紀錄與自選偏好，適合練習回顧與自主分享。[W3C Making Content Usable for People with Cognitive and Learning Disabilities](https://www.w3.org/TR/coga-usable/)
- 店舖與商品插畫為專案原創 SVG，介面圖示使用 [Lucide](https://lucide.dev/license)。

</details>
