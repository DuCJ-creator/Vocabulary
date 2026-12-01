---
version: alpha
colors:
  primary: "#F1BD4D"
  space: "#070B25"
  orbit: "#0D1235"
  panel: "#13193B"
  cyan: "#4EE6F4"
  venus: "#F1BD4D"
  venusDeep: "#B86800"
  readingSurface: "#F5F6FA"
  text: "#F7F9FF"
  muted: "#9FA8C7"
typography:
  display:
    fontFamily: "Bricolage Grotesque, Avenir Next, sans-serif"
  chinese:
    fontFamily: "Noto Serif TC, Iowan Old Style, serif"
rounded:
  portal: "27px"
  stage: "20px"
  tool: "12px"
spacing:
  portalGap: "8px"
  toolGap: "7px"
components:
  toolLink:
    height: "78px"
  stageBar:
    height: "58px"
---

# E Vocabulary — Venus Design Context

## Overview

Venus 是 Teacher Shirley 太空首頁中的「E Vocabulary」第一層目的地。這個 repository 將詞根與字綴、多義詞、片語、搭配、流行語、TOEIC 字彙與自主單字練習整合到同一頁，同時完整保留七個原始工具的設計、資料與互動。

視覺概念是「字彙星圖」：金黃色 Venus 只在頁首出現一次，第二層依學習方式分成 Word formation、Meaning & phrases 與 Applied vocabulary。入口的記憶點是帶有柔和雲帶的金色 Venus；七個工具使用平面索引，不再重複成第二圈星球。

## Colors

入口沿用總網頁的深藍太空底色與青色訊號色。Venus 使用暖金 `#F1BD4D`／深金 `#B86800`，對應總網頁中的黃色行星，並與 Saturn 的帶環金橘、Jupiter 的橘色及 Mars 的紅色區分。各工具只使用小面積識別色，白色內容舞台保留原始頁面自己的色彩。

## Typography

Bricolage Grotesque 用於英文、工具名稱與介面資料；Noto Serif TC 用於中文標題。七個字彙工具維持各自原有字體、排版與學習介面。

## Layout

版面順序為：緊湊導覽列 → 小型 Venus 身分列 → 三個學習群組 → 單一內容舞台。桌面版依學習目的分組，Applied vocabulary 可容納三個工具；窄螢幕改為上下排列與群組內水平滑動，不將七個工具縮成一字排開，也不改成星球卡片。

## Elevation & Depth

深度只用於入口外框、選中工具與內容舞台。原始字彙頁的卡片、搜尋、測驗與學習狀態由各頁自行管理。

## Shapes

Venus 是唯一的圓形天體，表面用三道雲帶辨識。工具索引使用 12px 圓角矩形，內容舞台使用 20px 圓角；所有入口互動元件都有清楚的 hover、active 與鍵盤焦點狀態。

## Components

- Tool group：以學習方式區分字形建構、語意與片語、實用字彙。
- Tool link：使用真實網址保存 `?tool=` 狀態，JavaScript 攔截後在同頁內容舞台開啟。
- Stage bar：顯示目前工具代碼、名稱與所屬群組。
- Content stage：同源載入七個原始工具並自動調整高度，保留固定載入與錯誤空間。
- Legacy notice：舊頁提示使用非阻塞 live-region，不使用瀏覽器 alert。

所有 HTML 與 CSV 都使用 `content/` 下的相對路徑，不再從舊 GitHub repository 或 raw GitHub 取得學習資料。既有單選控制保留 native select；此工具接受作業系統管理彈出層、鍵盤與輔助技術行為。

Runtime token ownership 採 Model B：`styles.css` 的 `:root` 是執行時 canonical owner；本檔鏡射相同值並記錄使用意圖。`colors.venus → --venus`、`colors.venusDeep → --venus-deep`、`colors.space → --space`、`typography.display → --display`、`rounded.tool → .tool-link`、`rounded.stage → .practice-stage`。

## Do's and Don'ts

- Do：完整保留七個原始字彙工具的搜尋、分類、測驗與資料。
- Do：Venus 只作為第一層入口身份，工具使用清楚的扁平索引。
- Do：新增字彙內容放入 `content/` 並以相對路徑載入資料。
- Don't：不要把原始工具簡化成統一的單字卡片。
- Don't：不要把七個工具畫成第二圈星球。
- Don't：不要重新連回舊 repository 取得 CSV 或學習內容。
