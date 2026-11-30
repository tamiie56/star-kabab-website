# Star Kabab & Restaurant website (React + Node)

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
- Admin panel (/admin): order ar reservation er status, menu, price, photo, branch, phone, hours
- Online order (cash), dam server e hisab hoy

## Data kothay thake
- Prothom bar chalale `server/seed.json` theke `server/db/site.json` toiri hoy.
- Pore change admin panel theke korun. `seed.json` bodlale `server/db/site.json` delete korte hobe
  (admin er kora change muche jabe).
- Order, reservation, photo: `server/db/` (backup rakhben, git e jay na).

## Live korar age
- Hosting e Node server ar persistent disk lagbe (shudhu static hosting e hobe na).
- HTTPS use korun, strong ADMIN_PASSWORD din.
- Reverse proxy er pichone rate limit shob visitor er jonno ek sathe count hobe. Proxy te alada rate limit din.
- Order/reservation er SMS ba email notification nei; staff ke admin panel khola rakhte hobe.
- Menu price, branch phone number verify korun.
- Demo notice soraate `server/db/site.json` e `"isDemo": false` (owner er permission thakle).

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
