# Dissociation 展示頁面

直接用瀏覽器開啟 `index.html` 即可瀏覽，不需要網路或伺服器。整個資料夾可直接壓縮帶走。

## 資料夾結構

```
Dissociation/
├─ index.html          所有文字內容都在這裡
├─ css/style.css       樣式（主色調定義在檔案最上方 :root）
├─ js/main.js          互動功能（選單、角色切換、CG 放大）
└─ assets/images/
   ├─ logo.svg         標題列 Logo（建議橫式、透明背景 PNG）
   ├─ hero.svg         首頁主視覺 1920×1080
   ├─ world.svg        世界觀插圖
   ├─ characters/      角色立繪 charN.svg（建議 800×1200 透明背景 PNG）
   │                   頭像 charN-thumb.svg（正方形）
   ├─ cg/              CG 圖 cgN.svg（16:9）
   └─ team/            成員頭像 memberN.svg（正方形）
```

## 替換素材

1. 把正式圖片放進對應資料夾。
2. 在 `index.html` 中修改圖片路徑（例如 `char1.svg` 改成 `char1.png`）。
   如果檔名和副檔名都跟佔位圖一模一樣，就不用改 HTML。
3. 文字佔位符都用【】標示，直接搜尋「【」就能找到全部要改的地方。

## 新增或刪除項目

- **角色**：複製或刪除一整段 `<article class="char-panel">`，右側頭像選單會自動產生。
- **CG**：複製或刪除 `<figure class="cg-item">`。
- **成員**：複製或刪除 `<div class="member">`。

## 注意

- 路徑請保持相對路徑（不要用 `C:\...` 這種絕對路徑），否則換電腦就讀不到。
- 檔名建議用英文、數字，避免中文與空白。
