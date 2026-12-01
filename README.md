# E Vocabulary (Venus)

Teacher Shirley 的單一字彙學習入口。Venus 只作為第一層身份；七個完整工具在同一頁切換，所需 HTML 與 CSV 全部位於同一個 repository。

## Repository structure

```text
vocabulary/
├── index.html
├── app.js
├── styles.css
├── content/
│   ├── root and affix/
│   │   ├── index.html
│   │   ├── root.csv
│   │   ├── prefix.csv
│   │   └── suffix.csv
│   ├── polysemy.html / polysemy.csv
│   ├── phrases.html / phrases.csv
│   ├── collocations.html / common collocations.csv
│   ├── buzzwords.html / buzzwords.csv
│   ├── TOEIC vocab.html / TOEIC vocab.csv
│   └── word-self-practice/
│       └── entry.html
├── shared/
│   └── legacy-ui.js
└── content-manifest.json
```

## Publishing

將整個資料夾放入 GitHub repository 根目錄並啟用 GitHub Pages。請透過網站伺服器開啟，因為字彙工具會以 `fetch()` 讀取 repository 內的相對 CSV。
