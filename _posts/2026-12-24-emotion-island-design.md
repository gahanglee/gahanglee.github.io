---
layout: post
title: "情緒島 App 的設計想法：RULER 與社會情緒學習通用設計"
date: 2026-12-24
section: research
category: 研究筆記
emoji: 🏝️
emoji_bg: "rgba(44,127,168,0.12)"
reading_time: 8
tags: [情緒島, RULER, UDSEL, UDL, 輔助科技]
excerpt: "情緒島是我為碩士論文自製的幼兒情緒學習 App。這篇說明設計時依據的兩個架構：RULER 決定要練哪些情緒能力，社會情緒學習通用設計（UDSEL）檢查不同幼兒能不能參與。"
---

[情緒島](/app/)是我為碩士論文自行研發的情緒學習 App，給 3 到 6 歲幼兒使用，教學場域是學前融合班。設計時我用兩個架構互相對照：RULER 決定要練哪些情緒能力，社會情緒學習通用設計（Universal Design for Social and Emotional Learning，UDSEL）用來檢查不同的幼兒是否都能參與。這篇整理的是設計上的考量，不是研究結果。

## 用 RULER 決定內容

[RULER 的五項能力](/blog/2026/12/24/ruler-five-skills/)是辨識、理解、標記、表達、調節。情緒島以「我覺得」和「我可以」為主要步驟，表達則由語音練習提供句型支持：

| 練習重點 | 對應的 RULER 能力 | App 裡的單元 |
|---|---|---|
| 我覺得 | 辨識、理解、標記 | 心情天氣、我的心情、情緒挑戰 |
| 我可以 | 調節 | 調節情緒、策略卡 |
| 說出感受 | 表達 | 語音練習，從「誰→做日常的事」到「誰→覺得→因為」共六階 |

RULER 有四個核心工具，情緒島只簡化採用其中兩個：「我的心情」參考 Mood Meter（情緒儀表板）的分區方式，「調節情緒」參考 Meta-Moment（後設時刻）的步驟。Charter（班級約定）和 Blueprint（藍圖）需要老師帶全班討論，比較適合在教室裡做，所以沒有放進 App。情緒島是研究者自製的工具，不是 RULER 官方的教材。

「我的心情」用「開心、不開心」當橫軸、「有力氣、沒力氣」當縱軸，分成四個象限。這個分法參考 Russell（1980）的情緒環狀模型與 Mood Meter（Brackett et al., 2019），但幼兒不一定懂「愉悅」「激發」這些詞，所以軸向改用幼兒的日常用語。

「情緒挑戰」從兩種差異明顯的情緒開始，再一層一層加入新的情緒。這個順序參考幼兒的情緒類別由寬到窄、先分出正負向的發展傾向（Widen & Russell, 2008）。App 不判定情緒的對錯，也不以選對與否決定能不能升到下一層。

## 用 UDSEL 檢查參與條件

UDSEL 提醒我們，同一套情緒課程，對不同的孩子會遇到不同的障礙（Rappolt-Schlichtmann et al., 2024）。我把四類障礙領域當成設計時的檢查清單：

| 障礙領域 | 情緒島的做法 |
|---|---|
| 身體、感官與認知可及性 | 觸控範圍大；動畫慢、短、不循環，老師可以減少動畫或放慢速度；不只用顏色當線索 |
| 情緒可及性 | 幼兒可以選擇暫停；所有情緒和策略的選擇都接納，參與就得到星星 |
| 文本、語言與言談 | 不需識字；每個選項都有圖卡和語音；先點一下聽名字，再點一次確定 |
| 執行功能 | 步驟固定、選項有限；不計時，讓幼兒有時間看和想 |

這些做法也對應 UDL 3.0 的三個原則（CAST, 2024）：用圖卡加語音呈現資訊（多元表徵）；幼兒可以點選圖卡，老師另外記錄幼兒用手指指認、AAC、口語或手勢回應（多元行動與表達）；幼兒可以選擇要不要畫心情、選哪一個策略（多元參與）。

## 所有幼兒用同一個版本

情緒島沒有另做「特殊版」。所有幼兒使用同一個版本，老師再依幼兒的熟悉程度調整設定，例如把「點兩下確定」改成點一下。這個決定參考 Daley（2025）的建議：把選項提供給所有人，可以避免標記出需要特定選項的孩子。這也對應學前教學金字塔以普遍性支持為基礎的分層概念。

## App 不做的事

設計時我也決定了幾件 App 不做的事：

- **不推論內在情緒**：幼兒選的顏色和表情，只代表他想指認的感覺，App 不據以判斷他「真正」的情緒。
- **不做診斷，也不評定能力**：老師記錄的提示層級（0 到 4）是用來描述支持的多寡，不是給幼兒打分數。
- **不儲存畫作**：「畫心情」畫板離開畫面就清除，不上傳。
- **不取代老師**：幼兒在班上遇到真實情緒事件時，老師的陪伴和日常語言，比 App 裡的練習更關鍵。

幼兒在 App 裡選對，不代表他在教室裡也能做到。研究會一起看 App 的紀錄、老師的觀察和訪談，確認幼兒是否在日常情境中用上這些能力。研究完成之後，我會再整理結果分享。

## 參考文獻

- Brackett, M. A., Bailey, C. S., Hoffmann, J. D., & Simmons, D. N. (2019). RULER: A theory-driven, systemic approach to social, emotional, and academic learning. *Educational Psychologist, 54*(3), 144–161. https://doi.org/10.1080/00461520.2019.1614447
- CAST. (2024). *CAST universal design for learning guidelines version 3.0*. https://udlguidelines.cast.org/
- Daley, S. G. (2025). Universal design of educational psychology? Improving theory and application by focusing on students with disabilities. *Educational Psychologist, 60*(3), 141–153. https://doi.org/10.1080/00461520.2024.2441661
- Rappolt-Schlichtmann, G., Cipriano, C., Boucher, A., & Robinson, K. H. (2024). Universal design for social and emotional learning. In T. E. Hall, K. H. Robinson, & D. Gordon (Eds.), *Universal design for learning in the classroom: Practical applications for K–12 and beyond* (2nd ed., pp. 113–135). The Guilford Press.
- Russell, J. A. (1980). A circumplex model of affect. *Journal of Personality and Social Psychology, 39*(6), 1161–1178. https://doi.org/10.1037/h0077714
- Widen, S. C., & Russell, J. A. (2008). Children acquire emotion categories gradually. *Cognitive Development, 23*(2), 291–312. https://doi.org/10.1016/j.cogdev.2008.01.002
