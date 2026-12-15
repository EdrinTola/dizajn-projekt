# FitPlus

Kërkohen: Node.js (version LTS), MySQL 8.

## Nisja
1. Baza: `mysql -u root -p < database/schema.sql`
2. Backend:
   - `cd backend`, `npm install`
   - kopjo `.env.example` si `.env` dhe plotëso fjalëkalimin e bazës dhe JWT_SECRET
   - `npm run create-user -- recepsion fjalekalim123 RECEPSIONIST Emri Mbiemri`
   - `npm run dev`
3. Frontend (terminal tjetër): `cd frontend`, `npm install`, `npm run dev`

## Ndarja e punës

| Anëtari | Moduli | Paketat dhe klasat |
|---|---|---|
| Edrin Tola | M1 – Anëtarësia | **presentation/membership:** `MembershipController`<br>**business/membership:** `MembershipService`, `MembershipProvider`, `Member`, `Plan`, `Subscription`, `Payment`, `PaymentMethod` (`CashPayment`, `CardPayment`)<br>**data/membership:** `MembershipRepository`<br>**frontend/src/membership:** faqet e anëtarëve, planeve, abonimeve dhe pagesave |
| Endi Reçica | M2 – Klasat dhe rezervimet | **presentation/booking:** `ScheduleController`, `BookingController`<br>**business/booking:** `ScheduleService`, `BookingService`, `FitnessClass`, `Room`, `Reservation`, `ConflictChecker`, `BookingRule` (`ActiveMembershipRule`, `ClassOpenRule`, `NoDuplicateRule`)<br>**data/booking:** `ScheduleRepository`, `ReservationRepository`<br>**frontend/src/booking:** faqet e orarit, rezervimit dhe prezencës |
| Të dy | Pjesa e përbashkët | **backend/src/common:** `auth` (`AuthController`, `requireRole`), `staff` (`StaffDirectory`), `db`, `config`, `errors`<br>**database/schema.sql**, **frontend/src/shared**, `backend/src/app.js` |

Çdo klasë ka një skicë me metodat nga DDD; trupat janë `TODO` dhe hedhin gabim derisa t'i zbatoni. Specifikimet (para-kushtet dhe pas-kushtet) janë në DDD të secilit modul. `app.js` i lidh objektet; M2 përdor `FakeMembershipProvider` derisa M1 të jetë gati.

Rregulli i varësive: presentation → business → data. M2 e përdor M1 vetëm përmes `MembershipProvider`.
