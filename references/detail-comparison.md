# Detail page: Lotte vs Amazoncar vs ours

Compared 2026-12-06. Lotte: `mycarsave.lotterentacar.net/cr/search/view?carId=327965` (notes in `lotte-mycarsave/detail-page-components.md`).
Amazoncar: `amazoncar.co.kr/cars/new/010240/04` (notes below, screenshots in `amazoncar/detail2-*.png`).

## Amazoncar new-car detail: components
Layout: main column 880px (long) + a **sticky quote panel** 360px on the right (top 96px). A sticky title+price strip sits under the header.
1. Title, "인기" badge, "from" price.
2. Variant chips (engine/seats, with counts) and grade cards with prices.
3. Tabs: 차량정보 / 사양정보. 차량정보 = studio image + maker, engine, seats, fuel; a running "총합" of chosen options.
4. 옵션: add-on packages with prices, exterior colours with prices, interior colour.
5. **Label-left condition rows:** maintenance service (basic services list + add-on checkbox), purchase option, yearly mileage (chips + "enter your own", notes), deposit and prepayment (chips with % and amounts, notes), driver age, property-damage cover, own-damage excess, included items, delivery region.
6. 사양정보: standard equipment grouped (powertrain, ADAS, safety, exterior, interior, seats, comfort, infotainment) plus option-package contents.
7. **Quote panel:** rent/lease toggle, "choose a period" list of 6 terms with monthly fee, VAT note, "견적 확인", "상담신청" link.
8. **Quote summary (modal):** car, price with discount formula, product, period, mileage, deposit, prepayment, monthly fee, buy-out price; buttons for quick consultation and the printable quote.
9. "계약준비서류 보기" (documents needed), quick-consultation form.

## Side by side

| # | Component | Lotte | Amazoncar | Ours before | Ours now |
|---|---|---|---|---|---|
| 1 | Title, price headline | yes | yes | yes | yes (with "listed fee under 36 months, 10,000 km") |
| 2 | Condition tags (no accident, panel work) | yes | no | yes | yes, with a "?" explanation |
| 3 | Share, save to cart, compare | yes | no | no | **share + save** (compare skipped) |
| 4 | View count | yes | no | no | skipped: would be an invented number |
| 5 | Limited-offer countdown | yes | no | no | skipped: invented urgency |
| 6 | Status banner + similar-car suggestions when unavailable | yes | no | no | **yes** (rented / in maintenance notice + similar cars) |
| 7 | Call button and consultation button | yes | yes | yes | yes |
| 8 | Photo gallery, 360° view, photo viewer | yes | studio image | single photo | single photo (as agreed) |
| 9 | Variant chips and grade cards | no | yes | no | not applicable: each page is one specific car; "similar cars" covers other trims |
| 10 | Basic info list | yes | yes | yes | yes |
| 11 | Options icon grid (fitted vs missing) | yes | no | yes | yes |
| 12 | Paid packages with prices and total | yes | yes | no | **yes** |
| 13 | Colours with prices | no | yes | no | not applicable (a used car has one colour) |
| 14 | Spec sheet (standard equipment by group) | no | yes | no | **yes** (sample list, TAD to supply the real one) |
| 15 | Maintenance status (oil, filter, battery) | yes | no | yes | yes |
| 16 | Tyre tread per wheel | yes | no | yes | yes |
| 17 | Cabin air scale | yes | no | yes | yes |
| 18 | Inspection summary: panel diagram + counts | yes | no | yes | yes |
| 19 | Full inspection record view, printable | yes | no | no | **yes** (dialog with print) |
| 20 | Insurance history cells | yes | no | yes | yes |
| 21 | Tooltips on terms ("?") | yes | no | no | **yes** (tag, inspection, insurance) |
| 22 | Rent calculator / condition rows | yes (6 groups) | yes (9 groups) | no | **yes**, all of both: product, period, maintenance, purchase option, mileage (+own), deposit, prepayment, age, property cover, own-damage excess, included items, region, documents |
| 23 | Sticky quote panel with fee per period | no (compact bar) | yes | no | **yes** (sticky panel; bottom bar on phones) |
| 24 | Rent / lease toggle | no | yes | no | **yes** |
| 25 | Quote summary with buy-out price, printable | partial | yes | no | **yes** |
| 26 | Basic services and insurance terms text | yes | yes | no | **yes**, as sample text (TAD replaces) |
| 27 | Documents needed for the contract | no | yes | no | **yes** (sample) |
| 28 | In-page section navigation | no | tabs | no | **yes** (sticky jump links) |
| 29 | Dated vehicle record | partial | no | yes | yes |
| 30 | Similar cars | yes | no | no | **yes** |
| 31 | Recently viewed, saved cars, back to top | yes (quick menu) | no | no | **yes** (quick menu on wide screens) |
| 32 | Sales manager card | yes | no | no | skipped: names a person; the phone CTA covers it |
| 33 | Customer reviews of the model | yes | no | no | skipped: we have no real reviews and will not invent them |
| 34 | "Rent vs buy" education block | yes | no | no | skipped: marketing claims we cannot verify |
| 35 | Pop-ups, mascot, chatbot, banner strips | yes | chat widget | no | skipped on purpose |
| 36 | Quick consultation form | no | yes | no | skipped: needs a backend; the call button stays |
| 37 | Compare cars | yes | no | no | not yet |

## Notes on the placeholder parts
- Pricing is a **placeholder model** (`src/lib/quote.ts`, 4 tests): factors for term, mileage, age, lease, plus the "+1,000,000 deposit lowers the fee by ~5,130" rule Amazoncar states. TAD gives the real rules.
- Contract terms, services, documents and the spec sheet list are sample text in `data/terms.json` and `data/cars.json` and are marked as samples on the page.
- Panel, tyre, insurance and option data are dummy values shaped like the reference pages.
