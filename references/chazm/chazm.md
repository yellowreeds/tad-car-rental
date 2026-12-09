# Chazm (차즘): site review notes

Site: `https://chazm.co.kr/` (Design & Practice Inc., Seoul). Reviewed 2026-12-09 with Chrome DevTools MCP at 1440x900.
Pages seen: home `/`, estimate index `/estimate`, car list `/product`, new-car detail `/detail?carCatalogId=738...`, used-lease takeover beta `/product/succession`.
Not seen: login-gated pages (내차고, 마이, 차주Q&A), the report flow behind "견적 분석 받아보기", checkout. Screenshots are in this folder.
Sent by the CEO as a reference for the **front-page quick picker**.

## 1. What Chazm is
A **broker/comparison service for NEW cars**, not a fleet owner. It compares lease and long-term rental quotes from 17 finance companies (the legal footer lists the capital firms) and a human adviser ("버디") negotiates. It holds no cars and no condition records. This is the opposite of TAD, which owns a fleet. We borrow its **navigation and quoting patterns**, not its business model.

## 2. Layout
- **Mobile-first web app.** On a 1440 desktop the whole site is one ~410px column centred on a grey page. No desktop layout exists.
- Bottom tab bar (floating pill): 홈, 차량찾기, 내차고 (my garage), 차주Q&A (owner Q&A, "NEW"), 마이. Top bar: logo + search icon only.
- Font Pretendard. Colours: near-black text, white cards on light grey, one **orange** accent (price highlights, "최다" most-chosen badges, active tab). Soft rounded cards (16-24px), pill chips.

## 3. The brand picker (what the CEO wants) = `/estimate`
Title "차량 견적 알아보기" (find a car quote). Flow:
1. Toggle **리스 / 장기렌트** (lease / long-term rental), URL `/estimate/LEASE` or `/RENTAL`.
2. One long page with two groups: **국산차 (domestic)** then **수입차 (imported)**.
3. Inside each group, **brands as sub-headings** (기아, 제네시스, 현대 ... / 랜드로버, 링컨, 벤츠, 아우디, 캐딜락, 테슬라, 포드, BMW, JEEP), each followed by a list of **models** (small studio photo, name, chevron).
4. Tap a model: `/estimate/LEASE/<model>` then trim, term, deposit, mileage, quote.

The CEO's wireframe is a compact version of this: tabs for 국산차 / 수입차, a row of brand tiles with 전체 (All). It is not Chazm's exact UI. His list adds 쉐보레, 르노, KG모빌리티, 상용차(특장) to domestic and drops Land Rover, Lincoln, Cadillac, Ford, Jeep from imported.

## 4. Car list = `/product` ("차량찾기")
- Top toggle **신차 | 중고승계 (Beta)**.
- Category tabs: 전체, 인기, 전기차 (highlighted in orange italics), 하이브리드, 국산차, 수입차.
- Filter chips (horizontal scroll): 제조사, 차종, 월 이용료, 연료, 이용 상품, 선납금, plus a filter icon. Sort: "많이 팔린 순" (best-selling).
- Row card: studio photo left, model, **"월 572,900원"**, tag (리스), "2,946명이 찜했어요" (saves count), heart. Orange "Tip" chip interleaved in the list.
- Fuel and body type are **filters/tabs**, not separate sections. This is relevant to the CEO's "신차 / 중고차 휘발유, 디젤, 전기차, 하이브리드" list.

## 5. Home (top to bottom)
1. Sticky promo strip ("내일을 차즘" campaign), hero card ("this month's best seller report") with one dark CTA.
2. **Quick icon row** (5): event, event, 빠릿출고 (fast delivery, with live count), 특가 (deals), 인기차량 (popular).
3. Promo carousel (n/7).
4. **빠릿출고 "delivered in 2 weeks"**: horizontal cards with weeks and "월 ...원~".
5. Articles (3). 6. **"내게 필요한 넉넉한 SUV"**: a dropdown that changes the recommendation criterion; ranked list with monthly price.
7. **Reviews** ("2,663명의 이야기"): cards with masked name, car, product, text, and the adviser's reply. 8. FAQ accordion (6). 9. Legal footer (registration number, company, address).

## 6. New-car detail = `/detail?carCatalogId&trimCatalogId&estimateId`
- Car name, studio photo, "차량 정보" chip, **trim dropdown**.
- Price card: "17개사 견적 중 최저가", a big animated number "572,900원/월", chips "보조금 적용 / 부가세 포함".
- Option groups, each with a "?" tooltip and an orange **"최다" (most chosen) badge**: 계약기간 (3/4/5 years), 선납금 (0/10/20/30%), 연간 주행거리 (1만/1.5만/2만/3만 km), 이용상품 (장기렌트 vs 리스, each with its own monthly price and notes: insurance and tax included or not, credit impact, plate type).
- Sticky bottom black CTA "견적 분석 받아보기" (get a quote analysis).
- Below: option-report upsell, partner offers, **a long grid of YouTube review clips**, a four-point value block (17-company comparison, instalment-vs-lease comparison, fast-delivery suggestion), "care" perks, reviews again, a 4-step process, FAQ (7), and a long legal disclaimer.
- **No lead form on the page itself:** the CTA leads to a report/adviser flow (login required, not seen).

## 7. 중고승계 (used-lease takeover, Beta) = `/product/succession`
21 listings of people handing over their running lease. Card: model, trim, **"월 815,680원"**, **지원금 (a transfer subsidy)**, product, **remaining months (37.8)**, **yearly mileage**. No photos, no condition or accident history. Its used-car idea is different from TAD's (own fleet with full history).

## 8. What is good
- Brand then model discovery is short and clear; fuel and price work as filters.
- "최다" badges guide choices; "?" tooltips on every option; monthly price shown everywhere.
- Fast delivery count and reviews build trust. Reviews are real and replied to by named advisers.
- Honest legal block (who signs the contract, no fees charged).

## 9. What is weak
- **Mobile only:** a phone column on a laptop wastes the screen.
- No vehicle condition data at all (not their business).
- Long pages of repeated blocks (reviews twice, FAQs twice); heavy promotion (events, Black Friday, referral).
- One 403 console error on detail and takeover pages. Heavy third-party content (many video clips).

## 10. Mapping to the CEO's request
| CEO asked | Chazm equivalent | Notes for TAD |
|---|---|---|
| Quick picker "원하는 차량으로 빠르게 견적까지!" with 국산차 / 수입차 tabs and brand tiles | `/estimate` (list), `/product` tabs 국산차 / 수입차 + 제조사 filter | Tabs + brand tiles on the home page; tile links to a filtered list. Step 1 only is drawn. |
| 신차 / 중고차 x 휘발유, 디젤, 전기차, 하이브리드 | Chazm has 신차 | 중고승계 toggle and fuel filter/tabs | Use a top-level 신차 | 중고차 | 상용차 switch and fuel as filter chips. |
| 상용차: 현대, 타타대우, 벤츠, 볼보 ... and 매매 / 구입 | None | Chazm has no commercial vehicles; need own design. |
| "견적까지" (to the quote) | Detail page quote builder; final step is an adviser flow | We already have a quote panel; the endpoint should be a consultation request. |

## 11. Open questions for the CEO
1. What are steps 2+ after the brand tile? (model, trim, term, quote?)
2. Does the picker list TAD's own cars (specific vehicles) or catalogue models (new-car quote)?
3. Is 신차 (new) a different product: quotes for new cars at the maker's price, not fleet cars?
4. 상용차: what do 매매 and 구입 mean (customers buy from TAD, TAD buys from customers, or both)? Quoted by monthly fee or by price?
5. Do we need 리스 vs 장기렌트, as Chazm shows?
