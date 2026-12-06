# Native Plant Finder (MERN)

React (Vite) → Express API → MongoDB. Advanced functionality implemented:

1. **Advanced search**: debounced, case-insensitive search across name, scientific name, description, wildlife benefits, and native range
2. **Multiple filters + growing-condition filtering**: sunlight, soil, water needs, bloom season (multi-select, combinable with search)
3. **Sorting**: name A–Z / Z–A, height, newest
4. **Pagination**: server-side (`page`, `limit`), 6 plants per page
5. **Favorites**: heart toggle, saved in `localStorage`, "Favorites" view filters through the API
6. **Loading indicators**: spinner while fetching, `aria-busy` on results
7. **Improved error handling**: network/server errors shown with a retry button; Express central error handler returns JSON; image fallback if a photo fails to load

## Run it

```bash
# 1) API
cd server
cp .env.example .env      # edit MONGO_URI if needed
npm install
npm run seed              # loads 16 sample plants
npm run dev               # http://localhost:5000

# 2) Client (new terminal)
cd client
npm install
npm run dev               # http://localhost:5173
```

## API

`GET /api/plants?q=&sunlight=Full Sun,Part Shade&soil=&water=&bloomSeason=&ids=&sort=name&page=1&limit=6`

Returns `{ data, total, page, totalPages }`. Also `GET /:id`, `POST`, `PUT /:id`, `DELETE /:id`.

## Architecture

React (UI, state) ↓ fetch `/api/plants` (Vite proxy) ↓ Express routes ↓ Mongoose ↓ MongoDB
