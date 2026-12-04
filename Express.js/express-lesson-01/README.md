# Express Lesson 01 — First Server & Routing

## Topics
- Express setup and first server
- Request/Response basics
- HTTP methods
- Route handlers
- Route parameters (`req.params`)
- Query strings (`req.query`)
- JSON request bodies (`req.body`)
- Status codes
- 404 fallback

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Server welcome |
| GET | `/api/health` | Health check |
| GET | `/api/users` | List users |
| GET | `/api/products` | List products |
| GET | `/api/products/:id` | Get one product |
| POST | `/api/products` | Create product in memory |
| GET | `/api/search?name=phone` | Search products |
| GET | `/api/about` | About endpoint |

## Example POST

Send a JSON request to `POST /api/products`:

```json
{
  "name": "Laptop",
  "price": 25000
}
```

Use Postman, Insomnia, or curl:

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Laptop\",\"price\":25000}"
```

## Important
This project stores products in memory. Restarting the server resets the products.
It is for learning routing and request/response—not a production database.

## Challenge
1. Add a `PATCH /api/products/:id` endpoint to update only the supplied fields.
2. Add `DELETE /api/products/:id`.
3. Validate that product names are strings and prices are positive.
4. Return a consistent JSON response shape for errors.

## GitHub

```bash
git init
git add .
git commit -m "Complete Express lesson 01"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```
