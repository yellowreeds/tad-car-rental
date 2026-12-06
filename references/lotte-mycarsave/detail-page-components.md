# Lotte My Car Save: used-car detail page, component notes

Page: `https://mycarsave.lotterentacar.net/cr/search/view?carId=327965&saleTyRent=true` (a KGM Torres, 2024 model)
Reviewed 2026-12-06 with Chrome DevTools MCP at **1440x900 desktop** (positions below are document pixels, x/y from the top-left).
Screenshots are in this folder: `detail2-a-top.png`, `-b-1100.png`, `-c-2780.png` (pop-up), `-d-inspection.png`, `-e-inspection-modal.png`, `-f-calculator.png`, `-g-reviews.png`.
Public page only. No login. I left out the sales manager's personal name.

Older notes on a different car from the same site are in `lotte-mycarsave.md`.

## 1. Page skeleton

Total height about 7,036 px. A **fixed header** (81 px) sits over a **two-column body**, then reviews, then the footer.

```
┌──────────────────────── fixed header 81px ────────────────────────┐
│ logo | 차량검색 | 신차렌트 | 서비스안내 |            로그인  더보기  │
├───────────────────────────────┬────────────────────────────────────┤
│ LEFT: gallery  x98  w770      │ RIGHT: info    x918  w420          │
│ pinned, fixed-height pane     │ scrolls with the page              │
│ with its own inner scroll     │ (about 4,500px of sections)        │
├───────────────────────────────┴────────────────────────────────────┤
│ reviews carousel (full width, y~6210)                              │
├────────────────────────────────────────────────────────────────────┤
│ footer: company links, support, SNS, app QR, legal text            │
└────────────────────────────────────────────────────────────────────┘
```

Key layout facts:
- Left pane is `#mCSB_1` (a custom-scrollbar container, 770 x 890). Its content is 3,356 px tall, so the **photos scroll inside the pane while the right column scrolls with the page**. The right column is the part users read; the gallery stays in view next to it.
- Right column is a single 420 px strip of stacked sections divided by thin rules.
- Content width is about 1,240 px (x98 to x1338) inside a 1,435 px page.

## 2. Header and the "compact bar"

1. **Fixed header**, 81 px, white: logo, 3 menu items, login, "더보기" menu.
2. **Compact summary bar** replaces the header contents once you scroll past the price block: car name, `30개월 / 선납금 15%` with a "조건변경" link, struck-through old price, red monthly price, cart and compare icons, and the sales phone number on the right. It keeps price and the call button always visible.

## 3. Left column: gallery (top to bottom)

| Block | Class / id | Size | Notes |
|---|---|---|---|
| 360° exterior viewer | `#react360view` / `.v360-viewer-container`, `.main-image-wrap` | 770 x 582 | A studio turntable photo of the car on a round platform, with a brand watermark. Draggable 360° view (a "theta viewer" pop-up also exists). |
| Scroll arrow | `.scroll-arrow-area` | fixed, 80 px | Down chevron to cue that the pane scrolls |
| Keyword tags | `.keyword-tags` | 770 x 40 | Dark bar with hashtags ("#한정특가") |
| Promo banner | `.detail-banner-area` (swiper) | 770 x 81 | Rotating ad strip with a close "x" button |
| Photo list | `.car-image-list` | 770 x ~2,643 | 17 photos in a 2-column grid: interior, seats, wheels, details. Clicking opens a photo viewer pop-up. |

## 4. Right column: sections in order (y positions are document pixels)

1. **Top row (y~160):** "1,551명이 조회했어요" (view count) and three icon buttons: share, add to cart (save), compare.
2. **Limited-offer timer (y~242):** blue bar "한정 특가" with a countdown (days, hours, minutes, seconds).
3. **Condition tags (y~280):** `정기관리` (regularly serviced), `무사고` (no accident) with a "?" tooltip, `단순수리` (simple repair).
4. **Title (H2, y242 to 272):** make, model, trim.
5. **Price block:** new-car price on the left ("신차가 3,376만원"), contract summary under it (`30개월 / 선납금 15%` plus "조건변경" link), and on the right the struck-through old price and the large red monthly price.
6. **Status banner:** "상담 중인 인기 차량입니다. 안심번호로 문의하세요!" (a popular car, ask through the safety number).
7. **Action row:** phone button (safety number) and a "상담 진행 중" (consultation in progress) button, disabled when the car is already being consulted on.
8. **Mascot recommendation panel:** speech bubble ("this car is in consultation, we recommend other Torres") plus a scrollable list of 4 similar cars (photo, tags, name, year, km, price, "상담신청" button). Shown only for cars in consultation.
9. **기본정보 (basic info, H3, y1173):** plate, mileage, body type, engine cc, year/month, fuel, exterior colour, interior colour, gearbox, seats, drive type. Listing date on the right. A two-column key/value list.
10. **Info note (H4):** "더 자세한 차량 상태가 궁금하신가요?" with an info icon. Says the sales manager explains detail photos on consultation.
11. **옵션정보 (options, H3, y1563):** grid of 10 icons (navigation, Hi-pass, rear camera, heated seats, ventilated seats, sunroof, smart cruise, head-up display, blind-spot warning, "+ all options"). **Present options are in red, absent ones in grey.** `#detailOptionMin`, 420 x 184.
12. **차량 관리 현황 (maintenance status, H3, y1857):** highlighted line "롯데렌터카가 직접 관리한 차량 입니다". A pink panel lists engine oil (replacement date), A/C filter (date), 12V battery.
13. **타이어 마모도 (tyre wear, H3, y2092):** a car outline with 4 wheel positions, tread depth in mm and estimated remaining km for each (for example 7.9 mm, 4.8만km). Footnote about how it varies. Link "관리이력 더 보기".
14. **실내 공기 쾌적도 (cabin air, H3, y2530):** 3-step scale (양호 / 쾌적 / 매우쾌적) with a tooltip and a note about odour and cleaning.
15. **법정성능점검 (statutory inspection, `#carHistoryArea`, y2878, 420 x 512):** two columns, **외부패널 (exterior panels)** and **주요골격 (main frame)**. Each has a rendered car image (white body, or the bare steel frame) and a legend with a blue dot "판금" (sheet-metal repair) and a red dot "교환" (replaced) with counts. Button "성능점검 더 보기" opens the full record (see section 6).
16. **보험이력조회 (insurance history, `#insuranceArea`, y3390, 420 x 376):** three cells with icons: 내차피해 (own-car damage, count and amount), 침수 보험사고 (flood), 소유자 변경 (owner change). A footnote explains the source (the national insurance institute) and that unfiled incidents are not shown. Button "보험이력 더 보기".
17. **렌트 계산기 (rent calculator, `#tab02`, y3830, 416 x 755):** selectable button rows for contract term (12/24/30/36 months), yearly mileage (7천 to 3만 km), prepayment % (0 to 30), deposit % (0 to 30), insurance age (26/30/35), maintenance package (실속정비 / 고급형). Each has a "?" tooltip. A result card shows the monthly fee and prepayment amount, a link "인수가 확인하기" (check purchase price at the end), and the insurance terms and disclaimers.
18. **Education block:** "중고차 구매 VS 렌트 고민될 때!" with reasons to rent (insurance included, and so on).
19. **Sales manager card:** team name, manager, "판매중 N대 / 판매대기 N대" (cars on sale and waiting), phone.
20. **Package details:** text blocks for the maintenance package (what is included) and insurance terms (driver range, liability limits, customer deductible).

## 5. Below the columns

- **Reviews (H2 "토레스 고객 후기", y6210):** a carousel of 3 cards at a time with arrows, "더보기" link. Each card: car trim, 5-star rating, a 2-line excerpt, masked name and date. It shows reviews of the same **model**, not of this single car.
- **Footer:** company link row, support phone and hours, SNS icons, app download QR, legal line (company registration, address).

## 6. Floating and overlay elements

| Element | Where | Notes |
|---|---|---|
| `#sideMenu` quick menu | fixed right, x1327, 68 x 432 | 최근본차량 (recently viewed, with a count badge), 장바구니, 견적보관함 (saved quotes), a close "x", and a TOP button |
| `#atFabSimilarCar` | fixed bottom-left | Purple pill "유사차량" with 3 thumbnails, opens similar cars; has a close "x" |
| Scroll-triggered pop-up `#inboundCarListPop` | centred, 550 wide | Appeared after scrolling: "내일 입고될 차량 먼저 상담받아보세요!" with 4 arriving cars and "사전상담" buttons. A lead-generation interrupt. |
| Inspection record `#carCheckViewPop` | centred, 900 x 810 | The full official record (below) with a print button |
| Other layers (hidden until used) | various | tyre check, Lotte certification, photo viewer, share, diagnosis, all options, theta (360) viewer, AI chatbot iframe (`#aiChatbotWrap`) |

### The inspection record pop-up (`#carCheckViewPop`)
Title: 중고차자동차성능·상태점검기록부, with a print button. Sections:
1. Red banner: **성능 책임보험 대상차량**, liability covered for 30 days or 2,000 km after purchase.
2. **자동차 기본정보**: name, plate, model year, inspection validity, first registration date, gearbox, fuel, chassis number, warranty type, engine type, reference price.
3. **자동차 종합상태**: usage history, status, parts, price estimate, notes; mileage and gauge state; chassis number state; emissions; tuning; special history; use change; colour; main options; recall target and status.
4. **사고·교환·수리 등 이력**: with the criteria for "accident" and "simple repair". **Exterior panels by rank (1랭크, 2랭크) and main frame by rank (A, B, C)**, each with price estimate and notes.
5. **자동차 세부상태**: about 37 rows by system (engine, gearbox, power transmission, steering, brakes, electrical, fuel, and so on), each rated.
6. **자동차 기타정보**: repair needed (exterior, interior, gloss, cleaning, wheels, tyres, glass), basic items held.
7. **최종 가격조사·산정 금액**, **특기사항 및 점검자 의견** (inspector's notes), **점검 장면 촬영 사진** (front and back photos), legal notices.

## 7. States seen on the page
- Limited-time offer (timer) versus normal.
- "상담 진행 중": the call button is disabled and a recommendation panel appears.
- Options: present (red) and absent (grey) icons.
- Tooltips on "무사고", the inspection and insurance titles, and every calculator group.

## 8. Measured quality (Lighthouse, desktop)
- Accessibility **83**, Best Practices **69**, SEO **83**.
- 55 low-contrast spots (the red price `#ff3333` on white is only 3.6:1; grey old prices 2.1:1), an unnamed save button, iframes without titles, a footer image without alt, **no `<main>` landmark**, 16 non-crawlable links, 27 console 404s, layout shift 0.2, 66 third-party cookies.
- Heading structure: H1 is the site title, H2 the car name, H3 each section, H4 sub-items. The tooltip text ("툴팁보기") is inside the headings, which pollutes the accessible names.

## 9. What to borrow for our detail page, and what to avoid

Borrow (all map onto data we already have or can add):
- **Two-column layout with the price and actions always reachable**, plus the compact sticky summary bar.
- **Condition tags** at the top of the info column.
- **Basic info as a two-column list**; **options as an icon grid with present/absent states**.
- **Maintenance status** (oil, filters, battery) and **tyre tread depth per wheel**.
- **Panel diagram with counts** (repaired vs replaced, exterior vs frame): this is the clearest answer to "changed panel history". Needs per-panel data, not only a list of events.
- **Insurance history cells** (own-car damage count and amount, flood, owner changes) with the honest footnote about unfiled incidents.
- **An "inspection record" view**: the full structured record for the car, printable.
- **Rent calculator** for the monthly fee (term, mileage, prepayment, deposit, insurance age).
- **Similar cars** and **recently viewed**.

Avoid or skip:
- Scroll-triggered pop-ups, promo banners, the mascot, countdown pressure and the AI chatbot overlay.
- Fixed floating widgets stacked over content (quick menu, similar-cars pill, TOP button).
- Headings that include tooltip text; low-contrast red prices; links with no `href`.
- Reviews until we have real ones. We must not invent them.

## 10. Not covered
- Mobile layout of this page, the contents of the tyre, options, photo-viewer and share pop-ups, the comparison page, and what the "조건변경" (change conditions) control does to the price.
- I did not test the 360° viewer interaction or the swiper behaviour beyond their size and position.
