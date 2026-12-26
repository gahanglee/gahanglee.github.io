/**
 * 情緒島 APP 滿意度調查 — 後端收集（Google Apps Script + Google Sheet）
 * 部署：試算表 → 擴充功能 → Apps Script → 貼上本檔 → 部署 → 網頁應用程式
 *       執行身分「我」；存取權「任何人」→ 複製 /exec 網址，貼到 pages/app-survey.html 的 ENDPOINT。
 * 隱私：只存匿名答案，不存 IP、姓名、裝置、孩子資料。
 */
var SHEET = '回應';
var COLS = ['時間','身分','u1','u2','u3','u4','c1','c2','c3','c4','f1','f2','f3','s1','s2','優點','建議'];

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(10000);
    var d = JSON.parse(e.postData.contents);
    if (d.hp) return out({ok: true});                 // 防機器人欄位
    var sh = SpreadsheetApp.getActive().getSheetByName(SHEET) ||
             SpreadsheetApp.getActive().insertSheet(SHEET);
    if (sh.getLastRow() === 0) sh.appendRow(COLS);
    var row = [new Date(), clean(d.role, 20)];
    COLS.slice(2, 15).forEach(function (k) {
      var v = Number(d[k]); row.push(v >= 1 && v <= 5 ? v : '');
    });
    row.push(clean(d.pros, 500), clean(d.advice, 500));
    sh.appendRow(row);
    return out({ok: true});
  } catch (err) {
    return out({ok: false});
  } finally { lock.releaseLock(); }
}
function doGet() { return out({ok: true, service: 'emotion-island-survey'}); }
function clean(s, n) {                                 // 防試算表公式注入
  s = String(s || '').slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}
function out(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
