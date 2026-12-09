# Glossary

Language used by TAD (탑오토다이렉트, Top Auto Direct) and this project. Terms only, no implementation.

## Listings

**Fleet car (중고차)**
A specific, individual car that TAD owns and rents out. Has a plate, mileage, status, inspection record, insurance history and one monthly fee. Shown to customers as a "used car" listing.
_Avoid_: "inventory item", "vehicle" (too vague).

**New-car model (신차)**
A car model and trim that does not exist yet as an individual car. The customer gets a monthly-fee quote for it and the car is delivered later. Has no plate, no inspection record, no insurance history and no availability status.
_Avoid_: calling it a "new fleet car".

**Commercial vehicle (상용차)**
A truck, bus or special-purpose vehicle, grouped by maker (Hyundai, Tata Daewoo, Benz, Volvo, and others). A separate top-level category beside New-car model and Fleet car. May be priced as a monthly fee, a one-time sale price, or both.

**Trim**
A grade of a New-car model (for example Premium RWD). Each trim has its own listed monthly fee. A Fleet car has one trim because it is one specific car.

**Estimated delivery**
How many weeks until a New-car model reaches the customer. Replaces availability status for New-car models.

**Category**
The top-level split of what TAD offers: New-car model, Fleet car, Commercial vehicle.

## Navigation

**Origin (국산차 / 수입차)**
Whether a brand is domestic or imported. Belongs to the brand, never to a single car.

**Brand picker**
The front-page widget ("원하는 차량으로 빠르게 견적까지!"): choose Origin, then a brand tile, to reach the matching listings.

## Money

**Monthly fee (월 이용료)**
What the customer pays each month under stated conditions. For a fleet car, the listed fee; for a new-car model, the quote result.

**Sale price (매매 가격)**
A one-time price to buy a commercial vehicle. Exists only where TAD supplies it.
