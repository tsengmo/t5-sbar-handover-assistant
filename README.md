# T5：結構化交班摘要與家屬訊息草擬（SBAR 交班助手）

## 簡介

本專案是 115 智慧雨林人才培育計畫的純軟體主題（T5），對應痛點 18（跨班與跨角色交接遺漏）與痛點 19（家屬聯繫與溝通紀錄）。它會自動過濾當班群組中的洗版訊息（如「收到」「OK」「+1」），將有效交班紀錄整理為 SBAR 四段式結構化交班摘要（S 情境、 B 背景、 A 評估、 R 建議），並依事件類型（日常近況、飲食交代、輕微事件、活動分享）產出語氣一致的家屬訊息草稿。程式零相依套件，僅使用 Node.js 內建模組。

> ⚠️ **重要提醒：涉及健康變化或受傷的訊息草稿，必須由專業人員（社工／護理師）審閱確認後方可發送，系統不會自動對外發送任何訊息。**所有家屬訊息皆標示為 `DRAFT（待社工/護理師審閱確認，不得自動對外發送）`，SBAR 評估段亦僅供觀察提醒，不作醫療診斷。

## 檔案說明

| 檔案 | 說明 |
| --- | --- |
| `src/t5Handover.js` | 核心邏輯：`buildStandaloneSbar()`（過濾洗版訊息、產出 SBAR 摘要）與 `draftFamilyMessage()`（依事件類型產出家屬訊息草稿），以及免責聲明常數 `T5_DISCLAIMER` |
| `scripts/runDemo.js` | 示範程式：以內建範例交班紀錄執行核心邏輯，將結果輸出至 `data/exports/2026-12-09_T5交班SBAR與家屬訊息草稿.json`，並在終端機印出摘要 |
| `package.json` | 專案設定（ES Module、零相依套件），提供 `npm run demo` 指令 |
| `data/exports/2026-12-09_T5交班SBAR與家屬訊息草稿.json` | 示範執行產出的 SBAR 摘要與家屬訊息草稿範例 |
| `index.html` | 瀏覽器版：不需安裝 Node.js，直接用瀏覽器開啟即可使用的 SBAR 交班助手網頁（核心邏輯與 Node.js 版相同） |
| `docs/程式及步驟.md` | 原始說明文件（痛點對應、核心設計、執行步驟） |

## 使用方式 / 安裝步驟

本專案零相依套件，不需 `npm install`，只需安裝 Node.js 18 以上版本。

1. 下載或複製本專案資料夾。
2. 開啟終端機，切換至專案根目錄。
3. 執行示範程式：

   ```bash
   node scripts/runDemo.js
   ```

   或使用 npm 指令：

   ```bash
   npm run demo
   ```

4. 執行結果會印在終端機，並儲存至 `data/exports/2026-12-09_T5交班SBAR與家屬訊息草稿.json`。

### 瀏覽器版

不需安裝任何軟體，直接用瀏覽器開啟根目錄的 `index.html` 即可使用：輸入班別名稱與交班紀錄（每行一筆），按下「產生 SBAR 摘要」；或輸入個案編號、選擇事件類型、填寫細節，按下「產生家屬訊息草稿」。也可一鍵載入示範資料，或將結果下載為 JSON 檔案。

## 技術棧

- **語言：** JavaScript（ES Module）
- **執行環境：** Node.js 18+（僅使用 `node:fs`、`node:path`、`node:url` 內建模組）
- **相依套件：** 無（零相依）
- **瀏覽器版：** 純 HTML + CSS + JavaScript，無任何外部函式庫或網路請求
- **資料格式：** JSON

## 台語語音模組（Breeze 4 整合方向）

老人長照場域很多長輩習慣講台語。本專案規劃整合 **Breeze 4** 台語語音辨識（台大學生發起、聯發創新基地與聯發科教育基金會支持的台語 ASR 共創計畫）：照護者或長輩家屬用台語口述狀況，辨識成文字後整理成 SBAR 交班摘要與家屬訊息，減少語言代溝造成的漏記。

- 計畫介紹：https://mashdigi.com/breeze-4-taiwanese-ai-project/
- **整合方式**：模型本體不塞進本 repo，改用 API 呼叫或官方下載連結取得模型後推論；本專案只負責錄音、接收辨識文字與後續處理。
- **狀態**：待 Breeze 4 釋出可用模型／API 後接上，目前功能不受影響。

## 展示與下載

- 線上展示（GitHub Pages）：https://tsengmo.github.io/t5-sbar-handover-assistant/
- 下載最新版（APK／EXE）：https://github.com/tsengmo/t5-sbar-handover-assistant/releases/latest
