#!/usr/bin/env python3
"""情緒島 APP 滿意度：統計分析（僅用標準函式庫）。
用法：python3 analyze.py 回應.csv [輸出.md]
輸入：從 Google Sheet「檔案→下載→CSV」匯出的『回應』分頁。"""
import csv, sys, math, statistics as st

SCALES = {
    '操作與介面': ['u1','u2','u3','u4'],
    '內容與情緒學習': ['c1','c2','c3','c4'],
    '互動功能': ['f1','f2','f3'],
    '整體': ['s1','s2'],
}
ITEMS = [i for v in SCALES.values() for i in v]

def num(x):
    try: return float(x)
    except: return None

def alpha(rows, items):
    full = [[r[i] for i in items] for r in rows if all(r[i] is not None for i in items)]
    k, n = len(items), len(full)
    if k < 2 or n < 3: return None, n
    iv = [st.variance([r[j] for r in full]) for j in range(k)]
    tv = st.variance([sum(r) for r in full])
    return (k/(k-1))*(1-sum(iv)/tv) if tv else None, n

def meansd(vals):
    vals = [v for v in vals if v is not None]
    if not vals: return '-', '-', 0
    return f'{st.mean(vals):.2f}', f'{st.stdev(vals):.2f}' if len(vals) > 1 else '-', len(vals)

def main():
    src = sys.argv[1]
    out = sys.argv[2] if len(sys.argv) > 2 else 'survey_report.md'
    rows = []
    with open(src, encoding='utf-8-sig', newline='') as fh:
        for r in csv.DictReader(fh):
            rec = {i: num(r.get(i)) for i in ITEMS}
            rec['role'] = (r.get('身分') or '').strip() or '未填'
            rows.append(rec)
    L = [f'# 情緒島 APP 滿意度分析報告', '', f'有效回收份數：{len(rows)}', '']
    roles = {}
    for r in rows: roles[r['role']] = roles.get(r['role'], 0) + 1
    L += ['## 填答者身分', '', '| 身分 | 人數 | 比例 |', '|---|---|---|']
    for k, v in sorted(roles.items(), key=lambda x: -x[1]):
        L.append(f'| {k} | {v} | {v/len(rows)*100:.1f}% |' if rows else '')
    L += ['', '## 各題描述統計（1–5 分）', '', '| 題號 | 平均 | 標準差 | n | 同意比例(4–5分) |', '|---|---|---|---|---|']
    for i in ITEMS:
        v = [r[i] for r in rows if r[i] is not None]
        m, s, n = meansd(v)
        agree = f'{sum(x >= 4 for x in v)/n*100:.1f}%' if n else '-'
        L.append(f'| {i} | {m} | {s} | {n} | {agree} |')
    L += ['', '## 構面統計與信度（Cronbach α）', '', '| 構面 | 題數 | 構面平均 | SD | α | n |', '|---|---|---|---|---|---|']
    for name, its in SCALES.items():
        sc = [st.mean([r[i] for i in its]) for r in rows if all(r[i] is not None for i in its)]
        m, s, _ = meansd(sc)
        a, n = alpha(rows, its)
        L.append(f'| {name} | {len(its)} | {m} | {s} | {a:.2f} |' .replace('| None |', '| - |') + f' {n} |' if a is not None else f'| {name} | {len(its)} | {m} | {s} | - | {n} |')
    a, n = alpha(rows, ITEMS)
    L += ['', f'全量表（{len(ITEMS)} 題）Cronbach α = ' + (f'{a:.2f}' if a is not None else '樣本不足無法計算') + f'（n={n}）', '',
          '> α 判讀常見參考：≥.70 可接受。2–3 題的構面 α 偏低屬常見現象，宜併同題間相關解讀。', '']
    L += ['## 依身分比較（各構面平均）', '', '| 身分 | n | ' + ' | '.join(SCALES) + ' |', '|---|---|' + '---|'*len(SCALES)]
    for role in roles:
        sub = [r for r in rows if r['role'] == role]
        cells = []
        for its in SCALES.values():
            sc = [st.mean([r[i] for i in its]) for r in sub if all(r[i] is not None for i in its)]
            cells.append(meansd(sc)[0])
        L.append(f'| {role} | {len(sub)} | ' + ' | '.join(cells) + ' |')
    L += ['', '各組人數偏少時僅作描述，不做顯著性推論。', '']
    open(out, 'w', encoding='utf-8').write('\n'.join(L))
    print(f'已輸出 {out}（n={len(rows)}）')

if __name__ == '__main__':
    main()
