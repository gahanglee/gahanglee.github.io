# 情緒島 APP 滿意度調查：後端與統計

匿名問卷。不收集姓名、IP、裝置或幼兒資料，也不上傳任何繪圖。

## 架構
- 問卷頁：`pages/app-survey.html`（網址 `/app-survey/`）
- 後端：Google Apps Script（綁定一份 Google 試算表），檔案 `Code.gs`
- 統計：`analyze.py`（只用 Python 標準庫）

## 設定步驟
1. 建立一份新的 Google 試算表。
2. 擴充功能 → Apps Script，貼上 `Code.gs` 全部內容並儲存。
3. 部署 → 新增部署 → 類型「網頁應用程式」；執行身分選「我」，存取權選「任何人」。
4. 複製 `/exec` 網址，貼到 `pages/app-survey.html` 的 `var ENDPOINT = '';`。
5. 推送後開啟 `/app-survey/` 測試填答，確認試算表「回應」分頁出現一列。

`ENDPOINT` 為空時，問卷顯示「問卷尚未啟用，資料未送出」，不會送出任何資料。

## 統計分析
1. 在試算表「回應」分頁：檔案 → 下載 → CSV。
2. 執行：`python3 survey-backend/analyze.py 回應.csv 報告.md`
3. 報告內容：身分分布、各題平均／標準差／同意率（4–5 分）、四個構面平均與 Cronbach's α、全量表 α、依身分的構面平均。
   各組人數少時不做顯著性檢定。

## 防護
蜜罐欄位、LockService、字數上限、試算表公式注入防護、瀏覽器端重複送出旗標。
