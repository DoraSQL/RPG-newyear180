<div align="center">

**繁體中文** ｜ [English](README.en.md)

# 🌠 跨年倒數 180 分鐘｜BACKSTAGE PASS 🎫

**`21:00 ──► 24:00`　跨年夜後台搶救・純前端文字冒險 RPG**

`純 HTML / JS` ・ `免後端 / 免 API Key` ・ `10 種結局` ・ `11 個成就` ・ `116 BPM City Pop BGM`

<br>

<a href="https://dorasql.github.io/RPG-newyear180/"><img src="docs/play-button.svg" width="236" alt="線上遊玩"></a>

</div>

一款純前端的跨年夜文字冒險 RPG。不用後端、不用 API Key、免安裝，手機和電腦打開瀏覽器就能玩。

- **風格介面**：場務工作單・印刷通行證風格，搭配輕快 116 BPM City Pop 背景音樂
- **部署方式**：支援 GitHub Pages 靜態網頁部署，也可本機直接離線開啟

💫 如果這個小東西，能讓你在等跨年倒數時多點樂趣，那就夠啦 XD

## 📋 故事背景

晚上 9 點，距離跨年午夜只剩 **180 分鐘**。你臨危受命接手跨年晚會後台，眼前同時爆出三個大麻煩：失蹤的煙火控制室鑰匙、聯絡不上的壓軸歌手 Luna，以及隨時可能黑屏的舞台大螢幕。

每個行動都會消耗真實倒數時間——你不可能把每件事都做完，必須自己決定先救哪一件。

## ✨ 遊戲特色

- **時間倒數壓力**：從 `21:00` 倒數至 `24:00`，剩餘時間低於 30 分鐘時會進入紅燈警示。
- **三位夥伴路線**：**小葵**（直播主）、**阿哲**（煙火技師）、**年糕**（橘貓），各有專屬捷徑與專屬完美結局。
- **數值檢定與隨機事件**：運用體力、冷靜、人氣與金錢進行擲骰檢定；後台突發狀況與暖場結果每次遊玩都不一樣。
- **支線與彩蛋**：除了主線三大危機，還會遇上想在午夜求婚的西裝大叔阿德，以及把 Luna 嚇跑後的補救路線。
- **高重玩價值**：收錄 **10 種結局**（含 2 個隱藏結局）與 **11 個成就**（含 2 個隱藏成就與跨輪次成就），並附帶結局圖鑑與下一輪解鎖提示。
- **背景音樂開關**：內建循環 BGM（`bgm.mp3`），採點擊後才載入設計不拖慢開場速度，標題頁與狀態列都能一鍵開關並記住偏好。
- **手機好讀好按**：按鈕至少 44px、常用按鈕 48px，手機劇情字 19px；選單可切換「標準／大／特大」字體並記住偏好。
- **統一手繪感圖示**：介面圖示全部換成同一套粗線 SVG，不同手機和電腦看起來都一樣。
- **閱讀節奏自己調**：打字速度有慢／中／快／瞬間四段，點一下畫面可直接顯示全文。
- **鍵盤也能玩**：按數字鍵選選項、空白鍵或 Enter 略過打字、Esc 關閉視窗。
- **貼心無障礙**：支援螢幕報讀，並會配合系統的「減少動態效果」設定關閉動畫。
- **自動存檔**：每進入新場景自動儲存進度於瀏覽器 `localStorage`；通關後會清空進度重來，但結局圖鑑與成就會永久保留。瀏覽器不允許存檔時（如無痕模式），當次仍可正常遊玩。

## 📸 遊戲畫面

### 電腦版

| 標題畫面 | 開場選夥伴 | 結局與成就圖鑑 |
|:---:|:---:|:---:|
| <img src="docs/screenshots/01-title.png" width="270" alt="標題畫面：場務通行證風格，有開始新遊戲與結局圖鑑按鈕"> | <img src="docs/screenshots/02-choose-partner.png" width="270" alt="開場劇情，從小葵、阿哲、年糕三位夥伴中選一位"> | <img src="docs/screenshots/03-gallery.png" width="270" alt="結局與成就圖鑑，未解鎖的結局顯示問號與提示"> |

### 手機版

| 後台指揮中心 | 解鎖成就 | 暖場碰運氣 |
|:---:|:---:|:---:|
| <img src="docs/screenshots/04-mobile-backstage.png" width="230" alt="手機版後台指揮中心，列出三個待解決的麻煩與可選行動"> | <img src="docs/screenshots/05-mobile-achievement.png" width="230" alt="手機版修好倒數螢幕並解鎖成就"> | <img src="docs/screenshots/06-mobile-luck.png" width="230" alt="手機版上台前暖場碰運氣，成功炒熱氣氛並解鎖成就"> |

## 🕹️ 開始遊玩

### 線上版（GitHub Pages）
手機或電腦直接打開就能玩：<https://dorasql.github.io/RPG-newyear180/>

> 想架設自己的版本：Fork 此專案後，在 **Settings → Pages** 選擇 `main` 分支（`/ (root)`）啟用即可。

### 本機離線遊玩
下載此專案後，直接雙擊資料夾內的 `index.html` 用瀏覽器開啟即可，不需要架設伺服器。

## 📁 檔案結構

| 檔案 | 說明 |
|---|---|
| `index.html` | 遊戲主頁面、場務工作單樣式表、SVG 圖示與背景音樂播放器 |
| `game.js` | 遊戲核心引擎（打字機效果、數值檢定、背包、成就、圖鑑與自動存檔） |
| `story.json` | 完整劇本、數值、道具、結局與成就設定檔 |
| `story.js` | 由 `story.json` 自動同步產生的備份檔，供本機直接雙擊 `index.html` 時讀取 |
| `bgm.mp3` | 116 BPM City Pop 循環背景音樂 |
| `tools/sync-story.js` | 劇本檢查與同步腳本，負責檢查節點斷鏈、模擬結局可達性並更新 `story.js` |
| `docs/` | README 使用的遊玩按鈕與遊戲畫面截圖 |
| `style.css` | 舊版樣式，目前未使用 |

## 🧪 測試

以瀏覽器模擬 320／375／1280px 三種寬度與三種字體大小，自動玩到結局，共檢查 547 個畫面，確認沒有跑版、按鈕夠大、音樂開關正常。（以上為電腦模擬，尚未涵蓋所有實體手機。）

## 🛠️ 自行改寫劇本

整個遊戲的引擎與劇本是分離的，想修改劇情或換成其他題材，只需要編輯 `story.json`，不用動到 `game.js`。

> **用了新的 emoji？** 請在 `index.html` 的 `S`（圖案）與 `EMOJI_MAP`（對照表）補上對應圖示，否則介面上會顯示成預設的星星。

改完 `story.json` 後，請在專案資料夾執行（需安裝 Node.js）：

```bash
node tools/sync-story.js
```

腳本會自動完成三件事：
1. 檢查所有選項與條件是否指向有效的節點。
2. 透過隨機模擬確認每個結局是否都能順利觸發。
3. 同步更新 `story.js`，確保本機雙擊 `index.html` 離線打開時也是最新劇本。

> **為什麼需要 `story.js`？**  
> 瀏覽器出於安全限制，直接雙擊開啟本機 `index.html` 時無法用 `fetch` 讀取同目錄的 `story.json`，因此離線模式會改讀 `story.js`；部署到 GitHub Pages 後則會直接讀取 `story.json`。

<details open>
<summary><code>story.json</code> 劇本欄位速查</summary>

### 節點結構

```json
"cafe": {
  "title": "場景標題",
  "scene": "☕",
  "text": [
    "一般劇情段落。",
    { "if": { "items": ["old_key"] }, "text": "只有符合條件才會顯示的段落。" }
  ],
  "onFirstEnter": { "stats": { "hp": 1 } },
  "onEnter": {},
  "choices": []
}
```

- 結局節點加上 `"ending": "結局代號"`，不需填寫 `choices`。
- 在文字中使用 `{time}`、`{money}` 可插入目前數值；加上 `.raw`（如 `{time.raw}`）可顯示原始數字。

### 選項常用欄位

| 欄位 | 說明 |
|---|---|
| `next` | 選擇後前往的節點 ID |
| `effects` | 數值增減（`stats`）、直接設值（`set`）、道具增減（`addItems` / `removeItems`）、旗標（`setFlags` / `clearFlags`） |
| `require` | 未達成條件時鎖定選項並顯示提示 |
| `showIf` | 未達成條件時隱藏選項 |
| `lockedHint` | 自訂鎖定提示（條件使用 `flags` 時建議填寫） |
| `risk` | 顯示風險警告標籤 |
| `check` | 數值檢定（擲 1–10 骰子加指定數值，大於等於 `dc` 即成功） |
| `random` | 依 `weight` 權重隨機決定結果與跳轉節點 |

### 進階機制

- **`onEnterRandom`**：進入節點時依 `chance` 機率觸發突發事件（可用 `skipFirst: true` 跳過首次進入）。
- **`route`**：自動分歧節點，由上往下比對條件並跳轉至第一個符合的目標，常用於午夜結局判定。
- **`format: "clock"`**：將剩餘分鐘數轉為倒數時鐘顯示；若 `zeroNode` 指向非結局節點，該節點需加上 `"ignoreZero": true`。
- **`achievements`**：支援單輪條件與跨輪次 `endingsUnlocked` 條件；加上 `"hidden": true` 可設為隱藏成就。

</details>


😺 如果覺得這個專案還不錯，歡迎幫我點一顆 ⭐ Star！  
😺 If you find this project helpful, feel free to leave a ⭐ Star!

