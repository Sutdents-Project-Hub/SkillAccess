# web 元件

## 元件責任

- 類型：Web 前端
- 專案：SkillAccess
- 提供門市職務練習、輔助設定與練習作品集。練習資料與成果卡選項在瀏覽器處理。

## 技術證據

- Next.js App Router、TypeScript、Node.js 24、pnpm
- Manifest 為 `package.json`，應用入口為 `app/page.tsx`

## 本機開發

```sh
pnpm install --frozen-lockfile
pnpm dev
```

本機網址為 [localhost:4311](http://localhost:4311/)。

## 品質與建置

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

建置產物位於 `out/`。可執行 `python3 -m http.server 4311 --bind localhost --directory out` 本機檢查靜態產物。

## 切換與焦點

- 導覽與練習步驟切換先以 `preventScroll` 移動焦點；目標標題離開可視區才立即定位，不啟用全域平滑捲動。
- 從首頁開始練習，再按「所有練習」（或成果頁返回）時，盡量還原進入前的捲動位置與來源按鈕；「選擇任務」維持刻意定位清單。
- 主內容與步驟採 160ms 的淡入與 4px 位移，只在切換時播放；數量、提示與輸入更新不重播，減少動態與列印模式停用轉場。

## 環境變數與部署

無需環境變數，目前未部署。資料及可用語音的限制見 [系統架構](../docs/architecture.md)。
