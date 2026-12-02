# Star Kabab & Restaurant website (React + Node + Supabase)

## Chalanor niyom
Node.js 20.19+ ba 22.12+ lagbe.

    npm install
    cp .env.example .env     # Windows: copy .env.example .env
                             # tarpor .env e ADMIN_PASSWORD din
    npm run dev              # website: http://localhost:5173

Live server e:

    npm run build
    npm start                # http://localhost:3001

## Feature
- Page: Home, Menu, Cart/Checkout, Track order, Reservation, Branches, About
- Admin panel (/admin, alada layout, public site e kono link nei): dashboard, order ar reservation er status, menu, price, photo, branch, phone, hours
- Online order (cash), dam server e hisab hoy

## Data kothay thake
- Prothom bar chalale `server/seed.json` theke `server/db/site.json` toiri hoy.
- Pore change admin panel theke korun. `seed.json` bodlale `server/db/site.json` delete korte hobe
  (admin er kora change muche jabe).
- Order, reservation, photo: `server/db/` (backup rakhben, git e jay na).

## Vercel e deploy
1. Project GitHub e push korun (`server/db`, `.env` push hoy na).
2. Vercel > Create New > Project > repo Import. Framework: Vite.
3. Environment Variables e `ADMIN_PASSWORD` dian, tarpor Deploy.

## Supabase connect
1. Supabase e project banan (region: Tokyo; onno region hole nicher note dekhun).
2. SQL Editor e `supabase/schema.sql` er puro lekha paste kore Run.
3. Project URL (Connect button) ar secret key (Settings > API Keys, `sb_secret_...`) nin.
4. Vercel > Environment Variables: `SUPABASE_URL`, `SUPABASE_SECRET_KEY`.
5. Redeploy.

Secret key chat, GitHub ba frontend code e kokhono diben na. `VITE_` prefix diben na.
Supabase er region onno hole `vercel.json` er `regions` bodlan (Tokyo `hnd1`, Singapore `sin1`, Mumbai `bom1`, Sydney `syd1`).
Local computer e `.env` e ei duita variable dile local server o Supabase use korbe.

## Live korar age
- Demo mode (`isDemo: true`) e online site customer er naam, phone, address save kore na.
- `vercel.json` er `X-Robots-Tag: noindex` er karone Google e site ashbe na. Official hole sorie din.
- Owner er permission chara official site hisebe chalaben na.
- Order/reservation er SMS ba email notification nei; staff ke admin panel khola rakhte hobe.
- Menu price, branch phone number verify korun.
- Vercel Hobby plan non-commercial use er jonno. Business er jonno plan er terms dekhun.
- `isDemo` bodlate `server/seed.json` (Vercel e admin save korar age) ba Supabase er `sk_site` table.

## Sources
- https://dhakaeats.com/restaurants/star-kabab-restaurant/
- https://en.wikipedia.org/wiki/Star_Kabab
- https://bdfoodblog.com/restaurants/star-kabab/
- https://food.pathao.com/restaurants/gq3ti/star-kabab-and-restaurant
- https://www.foodpanda.com.bd/restaurant/gpdj/star-kabab-banani-kabab-only
- https://www.foodpanda.com.bd/restaurant/ho71/star-kabab-and-restaurant-hotel-one-star

## Version 1 theke update korle
Update zip er file gulo purono folder er upor copy/replace korun, tarpor ei purono file gulo delete korun
(egulo ar use hoy na):

- `src/data/` (puro folder)
- `src/components/`: About.jsx, Branches.jsx, Highlights.jsx, KababArt.jsx, MenuBoard.jsx, Visit.jsx

Tarpor `npm install` ebong `npm run dev`.

## Photo
- Food photo gulo Pexels er free stock photo, internet theke load hoy. Egulo Star Kabab er nijer chobi noy.
- Slider ar banner er photo: `src/lib/photos.js`. Dish er photo: admin panel.
- Publish korar age protita photo browser e dekhe nin, dish er sathe mile kina.


