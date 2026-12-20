# Coffee shop — team project

**Website:** https://aliyusha0.github.io/coffee-shop/public/
**Repository:** https://github.com/aliyusha0/coffee-shop

Website of a coffee shop in Almaty: drinks from a PostgreSQL database, a delivery form and an admin page. Built with HTML, CSS, JavaScript, Node.js, Express and PostgreSQL.

## Team and Contributions

- **All pages (Team):** Shared burger menu, dark theme, `public/js/common.js`, `public/css/styles.css`.
- **Home page (`public/index.html`) — Akimbayeva Aliya:** Drink cards loaded from the database (`GET /api/items`), filter, search, sorting, and mobile card layout fixes (`public/js/index.js`, `public/css/index.css`).
- **Delivery page (`public/delivery.html`) — Yelizaveta Kolkova:** Interactive FAQ accordion, payment methods via `fetch()`, contact form with validation and 300-character counter, PostgreSQL delivery inquiries integration (`public/js/delivery.js`, `public/css/delivery.css`, `routes/delivery.js`, `database/`).
- **About us page (`public/history.html`) — Kudaibergen Dariya:** Dynamic image gallery via `fetch()`, interactive gallery controls, and modal windows for Principles.
- **Discounts page (`public/discounts.html`) — Absaliamova Kamilla:** Countdown timer, live price calculator, drinks loaded from `/api/items` with loading/error states, and mobile/header CSS fixes (`public/js/discount.js`, `public/css/discount.css`).
- **Menu page (`public/menu.html`) — Bairakimova Galiya:** Shopping cart, drink modal window, and scroll-to-top button (`public/js/menu.js`). Drink cards loaded from the database (GET /api/items) with "Loading..." and error messages, search by drink name, category filter, drink details modal, "Add to Cart" buttons, cart saved in PostgreSQL instead of localStorage (GET, POST and DELETE /api/cart), cart modal showing each drink's name and quantity (public/js/menu.js, public/css/menu.css, routes/items.js, routes/cart.js, database/).
- **Admin page (`public/admin.html`) — Team:** Visitor messages list (`GET /api/delivery-inquiries`), add-drink form (`POST /api/items`), and delete button (`DELETE /api/items/:id`) in `public/js/admin.js`, `public/css/admin.css`, `routes/admin.js`.

## Fixes

| Feedback (what was wrong) | What we changed | File(s) |
| :--- | :--- | :--- |
| "Get to know us" cards layout on phones | Changed cards to display in a single column on small screens | `public/css/index.css` |
| Old discount CSS rules overrode shared header styles | Removed conflicting rules and added responsive countdown/calculator layout | `public/css/discount.css` |
| Delivery form feedback, error and character counter placement | Kept error and counter aligned in `.counter-row`, blocked duplicate submits during requests, added clear status messages | `public/js/delivery.js`, `public/css/delivery.css` |
| Frontend and backend structure for database integration | Moved frontend files to `public/`, removed static `public/data/items.json`, connected Express routes and PostgreSQL | `server.js`, `routes/`, `database/` |

## Project Structure

- `public/` — frontend pages, styles, scripts, images, and JSON data
- `routes/` — backend API routes (`items.js`, `admin.js`, `delivery.js`)
- `database/` — SQL scripts (`schema.sql`, `seed.sql`)
- `docs/` - presentation (`presentation.pdf`)
- `server.js` — Express server entry point and static file serving
- `db.js` — PostgreSQL connection pool using environment variables
- `.env.example` — sample environment variables
- `.env` — local settings and secrets (ignored by Git)

## How to Run Locally

1. Install [Node.js](https://nodejs.org/) (LTS) and [PostgreSQL](https://www.postgresql.org/download/).
2. Clone the repo and open the project folder.
3. Run `npm install` to install dependencies from `package.json`.
4. Create a database in PostgreSQL, for example `coffee_shop`.
5. Run the SQL scripts from `database/`: first `schema.sql` (creates the tables), then `seed.sql` (adds the initial cards and sample messages).
6. Copy `.env.example` to `.env` and fill in your database name, PostgreSQL password, host, and port (`5432` by default).
7. Run `npm start` and open `http://localhost:3000`. The admin page is `http://localhost:3000/admin.html`.

Running `schema.sql` again deletes all saved data and creates empty tables.

## API Routes

All routes return JSON (except `204 No Content` on successful deletion) and use parameterized queries (`$1`, `$2`, ...) for visitor data.

| Method | Route | What it does | Status codes |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/items` | Returns all drink and dessert cards from `items` ordered by `id` | `200`, `500` |
| `POST` | `/api/items` | Validates input with `checkDrink` and adds a new card (`admin.html`) | `201`, `400`, `500` |
| `DELETE` | `/api/items/:id` | Deletes a card by its `id` (`admin.html`) | `204`, `404`, `500` |
| `POST` | `/api/delivery-inquiries` | Validates and saves a visitor message from the delivery contact form | `201`, `400`, `500` |
| `GET` | `/api/delivery-inquiries` | Returns all visitor messages ordered by `id DESC` (`admin.html`) | `200`, `500` |

## Database Schema

### Table: `items`
Stores drink and dessert cards displayed on the website.

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `SERIAL` | `PRIMARY KEY` | Unique auto-incrementing card ID |
| `name` | `VARCHAR(100)` | `NOT NULL` | Name of the drink or dessert |
| `category` | `VARCHAR(30)` | `NOT NULL`, `CHECK (category IN ('coffee', 'cold', 'tea', 'seasonal', 'dessert'))` | Product category |
| `price` | `INTEGER` | `NOT NULL`, `CHECK (price > 0)` | Current price in KZT |
| `old_price` | `INTEGER` | `CHECK (old_price > price)` | Previous price before discount (`NULL` if no discount) |
| `image` | `VARCHAR(200)` | `NOT NULL` | Relative path to the card image |
| `description` | `TEXT` | `NOT NULL` | Short description of the item |

### Table: `delivery_inquiries`
Stores messages submitted through the contact form on `delivery.html`.

| Field | Type | Constraints | Description |
| :--- | :--- | :--- | :--- |
| `id` | `SERIAL` | `PRIMARY KEY` | Unique auto-incrementing inquiry ID |
| `name` | `VARCHAR(100)` | `NOT NULL` | Visitor's name |
| `phone` | `VARCHAR(25)` | `NOT NULL` | Visitor's phone number |
| `email` | `VARCHAR(150)` | `NOT NULL` | Visitor's email address |
| `message` | `TEXT` | `NOT NULL` | Delivery question or message |
