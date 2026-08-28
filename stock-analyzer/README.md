# StockLens — 跨裝置股票 K 線分析工具

一個響應式 Web 應用，可在電腦、手機、平板瀏覽器上使用，整合 [TradingView](https://www.tradingview.com/) 免費圖表元件，提供 K 線圖、技術指標與市場總覽。

## 功能

- **K 線圖表**：TradingView Advanced Chart，支援日/週/月線及分鐘級別
- **技術指標**：預設 MA、RSI、MACD、成交量，可在圖表內自由新增更多指標
- **技術分析摘要**：TradingView 綜合買賣評分
- **自選股清單**：儲存於瀏覽器 localStorage
- **市場總覽**：台股、美股、加密貨幣
- **即時報價跑馬燈**：自選股即時價格
- **響應式設計**：手機、平板、桌面皆可使用

## 關於 TradingView API

TradingView **沒有**對外開放的股價資料 API。他們提供的是：

| 方案 | 說明 | 費用 |
|------|------|------|
| **Widgets（本專案使用）** | 嵌入即用，內建行情資料 | 免費 |
| **Lightweight Charts** | 開源圖表庫，需自行串接資料源 | 免費 (Apache 2.0) |
| **Advanced Chart Library** | 完整圖表，需自行提供資料 | 需申請商業授權 |

本工具使用 TradingView 免費 Widget，無需 API Key，即可在任意裝置的瀏覽器中使用。

## 快速開始

```bash
cd stock-analyzer
npm install
npm run dev
```

開啟 http://localhost:5173 即可使用。

## 建置與部署

```bash
npm run build
npm run preview
```

`dist/` 目錄可部署至 Vercel、Netlify、GitHub Pages 等靜態託管服務，部署後即可在任何裝置透過網址存取。

## 技術棧

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4
- TradingView Widgets

## 免責聲明

本工具僅供學習與研究，所有行情資料由 TradingView 提供，不構成任何投資建議。
