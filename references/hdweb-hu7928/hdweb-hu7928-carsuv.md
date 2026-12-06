# CARSUV / 카서브 — http://hu7928.s33.hdweb.co.kr/

Reviewed 2026-12-06 with Chrome DevTools MCP. Public pages only (no login, no admin).
Screenshots are in this folder. The Lighthouse report is in `lighthouse-mobile/`.
Pages seen: home (desktop + mobile full-page), 장기렌트 국산 listing page (desktop). I did not reach a car detail page.

## What it is
A small **long-term rental / lease broker** ("CARSUV 렌터카", company name 카서브, Seoul Yeongdeungpo). The site is a **ready-made hosted template** (`hdweb.co.kr`, a PHP/Gnuboard-style site builder: `/sh_page/*.php`, `/bbs/board.php?bo_table=...`, jQuery 1.8.3), on a staging-style subdomain over plain **HTTP**, set to **noindex,nofollow**. It looks like a work in progress or a demo, with only **1 car** in the "immediate delivery" (즉시출고) list on the day, shown as "(준비중)" (in preparation) and priced at "0원".

Relevance to us: low as a model for features. It is useful mainly as an example of the simple structure a small broker would use, and of what to avoid.

## Site map
- 장기렌터카소개 → 장기렌트 `/sh_page/page35.php`, 리스 `page36`, 대여절차/구비서류 `page37` (rental, lease, process and required documents)
- 차량검색 → 즉시출고 `car_list.php`, 장기렌트 국산 / 수입 / 상용차(특장) `car_rental.php?type=1|2`
- 차량견적문의 (quote inquiry)
- 고객센터 → 공지사항, 자주하는 질문 (FAQ), 리뷰, 1:1 문의하기 (bulletin-board pages)
- Floating "간편신청" (quick request) button and TOP button.

## Layout
Home, top to bottom:
1. White header with logo, four menu items and a black pill button "1:1 문의하기".
2. Full-width hero slider (5 slides, vertical dots), dark car photo with a white headline "지금 바로 신속한 출고가 필요하신가요?".
3. **Brand tile row** (전체, 현대, 기아, 제네시스, KG모빌리티, 르노, 쉐보레, 상용차(특장), 수입차). The selected tile has a blue outline.
4. Result line "즉시출고 차량 총 1대가 검색되었습니다" and the car cards.
5. **Car card:** model + trim, exterior and interior colour, extra options, vehicle price, "월렌트가 0원 ~", and lease terms (48개월, 선납금 10%, 만 26세 이상), with 간편신청 buttons.
6. Promo banner "CAR SUV — 당신의 드라이빙 라이프를…" and the footer (company registration, phone 070-…, hours 9–18).

The rental listing page (`car_rental.php?type=1`) has 국산차 / 수입차 tabs, the same brand tiles, a note "브랜드 선택 후 차량이 검색됩니다" and a block of text about the broker's benefits. I clicked a brand and no results appeared, so I could not see the real list (it may need data that isn't loaded yet on this demo site).

## Visual style
- Font: Nanum Gothic (older Korean web font). White page, black buttons, one blue accent, a yellow/orange tab ("리스") with weak contrast.
- Large hero photo, simple rounded brand tiles. Clean but generic template feel. No filters beyond brand.

## Tech observed
- jQuery 1.8.3 (2012), jQuery UI, Swiper, AOS, feather icons. Server-rendered PHP. No map SDK.
- Very light: **41 requests, about 133 KB**, DOMContentLoaded ≈ 160 ms, load ≈ 165 ms (warm cache, indicative). It is empty of data, so this says little about a real catalogue.

## Measured (Lighthouse mobile, home page)
- Accessibility **77**, Best Practices **52**, SEO **38**
- **Not HTTPS** (41 insecure requests, no redirect to HTTPS)
- **No `<title>`, no meta description**, `robots: noindex,nofollow`
- Zoom disabled (`user-scalable=no`), search button with no accessible name and a touch target under 24 px, low-contrast text (#999 on white, white on orange), carousel list markup invalid
- Terms/privacy links are `javascript:void(0)` pop-ups, so they are not crawlable
- One 404 in the console

## What works well
- Fast and very light.
- Simple structure: brand tiles first, then results, with a clear "1:1 문의" (one-to-one inquiry) route.
- Dedicated tabs for domestic vs imported vs commercial vehicles (a useful split for Korea).
- The lease terms are printed on the card (term, prepayment %, minimum driver age).

## What doesn't
- Almost no content or data, so the card and filter design can't be judged.
- Brand is the only filter. No price, year, mileage, fuel or body-type filters.
- No vehicle condition or history at all.
- Insecure HTTP, no title or description, noindex, weak accessibility.
- Dated stack (jQuery 1.8.3, Nanum Gothic), generic template look.

## Ideas to borrow for our project
1. Split the catalogue into 국산 (domestic) / 수입 (imported) / 상용차 (commercial) as top-level tabs or filters.
2. Brand tile row as the first filter, with a visible selected state. Add counts like Lotte does.
3. Put contract basics (term, prepayment, minimum driver age) directly on the card.
4. Keep a persistent quick-inquiry button on every page.
5. Process / required-documents page (대여절차/구비서류) is a useful content page for first-time renters.
6. Avoid: HTTP only, missing title/description, noindex on a live site, zoom lock, jQuery-era stack.

## Not covered
Car detail page (none reachable), the rental listing results (clicking a brand returned nothing), quote form, 1:1 inquiry form, FAQ and review boards, real catalogue performance.
