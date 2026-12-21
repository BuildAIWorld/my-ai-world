# My AI World · 工作區

[English](README.md) · [版本清單](repositories.json) · [腳本](scripts/README.md)

將 workspace 與五個獨立倉庫放在同一層。使用 Node.js 24 執行 npm ci、npm test。npm run status 只讀檢查。npm run checkout -- experiments 透過 SSH 補齊缺少的實驗倉庫，不會覆蓋現有目錄。npm run check 核對目錄與版本。啟動遊戲仍需已安裝的原父工程。
