# Capstone E‑Commerce (Week 8 Project)

A minimal full‑stack web app built per your capstone brief. It includes:
- **Backend**: Node.js + Express API (products, cart, checkout)
- **Frontend**: Vanilla HTML/CSS/JS
- **Mock data**: In‑memory products and cart (no database needed)

## Quick Start

### 1) Backend
```bash
cd backend
npm install
npm run start
# Server => http://localhost:5000
```

### 2) Frontend
Simply open `frontend/index.html` in your browser.
(Ensure the backend is running so API calls work.)

## API Endpoints
- `GET /api/products` — List all products
- `GET /api/cart` — Get cart items
- `POST /api/cart` — Add item `{ id, name, price }`
- `DELETE /api/cart/:id` — Remove item by id
- `POST /api/checkout` — Complete order `{ cart, total }`

## Repo Setup (Git)
```bash
git init
git add .
git commit -m "Capstone initial commit"
git branch -M main
git remote add origin <your-repository-url>
git push -u origin main
```

## Deploy
- **Backend**: Render/Heroku (Node service)
- **Frontend**: Netlify or GitHub Pages (static hosting)
- Update `API` base URL in `frontend/script.js` after deploying backend.

## Screenshots
Add screenshots to `/screenshots` and reference them here.
