# Coffee shop — team project

**Website:** https://aliyusha0.github.io/coffee-shop/public/
**Repository:** https://github.com/aliyusha0/coffee-shop

Website of a coffee shop in Almaty: drinks from a PostgreSQL database, a delivery form and an admin page. Built with HTML, CSS, JavaScript, Node.js, Express and PostgreSQL.

## Midterm 2 features

### All pages - Team 
- The burger menu, dark theme, `common.js`, `styles.css`, are team work.

### Home page (`index.html`) - Akimbayeva Aliya
- R3 Drink cards from JSON + filter + search ( `js/index.js`, `data/items.json` )
- Extra  Sort by price and name ( `js/index.js` )
- Bonus fetch from data/items.json (`js/index.js`)

### Delivery Page (`delivery.html`) - Yelizaveta Kolkova
- Interactive FAQ accordion, one item open at a time (`js/delivery.js`) 
- Payment methods loaded from JSON via fetch() (`js/delivery.js`, `data/delivery.json`)
- Contact form with validation and a 300-character counter (`js/delivery.js`)

### About us page (`history.html`) - Kudaibergen Dariya
-  Added a dynamic image gallery using JSON data and fetch()
- Implemented interactive gallery functionality using JavaScript
- Implemented modal windows for the Principles section, displaying detailed descriptions when users click on an image

### Discount page (`discounts.html`) - Absaliamova Kamilla
- Extra Countdown timer to the end of the offers, updates every second (`js/discount.js`).
- Extra Price calculator: price × quantity − discount, updates live on input (`js/discount.js`).
- Extra Drinks and prices loaded from the database via fetch() (GET /api/items), with a loading message and an error message (`js/discount.js`).

### Menu page (`menu.html`) - Bairakimova Galiya
- Shopping cart: add drinks to cart, update item counter, save cart data in localStorage, and reset cart (`js/menu.js`).
- Drink cards modal: display additional drink information when clicking a card; close modal using the × button, outside click, or Escape key (`js/menu.js`).
- Scroll-to-top button: appears after scrolling down more than 100px and scrolls back to the top (`js/menu.js`).

## Post-Midterm Updates & Fixes

### Project Structure
* `public/` - frontend pages, styles, scripts, images, and JSON data
* `routes/` - backend API routes (for example, `routes/delivery.js`)
* `database/` - SQL scripts to create tables and add initial data
* `server.js` - main server file
* `.env.example` - sample environment variables
* `.env` - local settings and secrets (ignored by Git)

### Admin page (`admin.html`) - Team
- **Messages:** Shows the questions that visitors send with the delivery form (`GET /api/delivery-inquiries`).
- **Add a drink:** A form that adds a new card to the website (`POST /api/items`), with a success or error message.
- **Delete:** A Delete button for each drink (`DELETE /api/items/:id`).
- **Validation:** Before saving a drink, the server checks every field with `checkDrink` and answers with JSON and status 400 if something is wrong. Queries use placeholders (`$1`, `$2`) against SQL injection.
- **Files:** `public/admin.html`, `public/js/admin.js`, `public/css/admin.css`, routes in `routes/admin.js`.
  

### Delivery Page (delivery.html) - Yelizaveta Kolkova
- **Backend & SQL:** Added Express server (`server.js`), delivery route (`routes/delivery.js`), and SQL scripts (`database/`) to validate inquiries and save them to PostgreSQL.
- **Form & JS:** Updated `public/delivery.js` to submit JSON via `fetch()`, handle errors and statuses, block duplicate clicks during requests, and keep error/counter placement clean.
- **Styles & layout:** Refined delivery page styles and form feedback states.
- **Structure & Git:** Moved frontend files to `public/`, split routes into `routes/`, added `.env.example`, and kept `.env` and `node_modules/` ignored.


### Discount page (`discounts.html`) - Absaliamova Kamilla
- Countdown timer: Counts down to the end of the offers in days, hours, minutes and seconds, updates every second with setInterval and shows a message when the offers end (`public/js/discount.js`).
- Price calculator: Calculates price × quantity − discount, updates live on the input event, checks the quantity (1–20) and shows an error message next to the result (`public/js/discount.js`).
- Data from the database: Loads drinks and prices with fetch(«/api/items») and async/await, shows a loading message and an error message, and checks response.ok (`public/js/discount.js`, route `GET /api/items`).
- Styles & layout: Added styles for the countdown banner and the calculator with a phone layout, and removed old rules that overrode the shared header styles (`public/css/discount.css`).

### Home page (`index.html`) - Akimbayeva Aliya
- **Backend & SQL:** Added the `items` table and 12 drinks (`database/schema.sql`, `database/seed.sql`), the PostgreSQL connection (`db.js`), and the route `GET /api/items` (`routes/items.js`).
- **Cards & JS:** Updated `public/js/index.js` to load the cards from the database via `fetch("/api/items")` and `async/await`, with a "Loading…" message and an error message. Filter, search and sort still work.
- **Styles & layout:** Fixed the "Get to know us" cards on phones: they now go in one column (`public/css/index.css`).
- **Structure & Git:** Connected the cards route in `server.js` and removed `public/data/items.json`, because the data is now in the database.

## How to Run Locally
1. Install [Node.js](https://nodejs.org/) (LTS) and [PostgreSQL](https://www.postgresql.org/download/).
2. Clone the repo and open the project folder.
3. Run `npm install` to install all packages from `package.json`.
4. Create a database in PostgreSQL, for example `coffee_shop`.
5. Run the SQL scripts from `database/`: first `schema.sql` (creates the tables), then `seed.sql` (adds the drinks and sample messages).
6. Copy `.env.example` to `.env` and write your database name, PostgreSQL password and port (`5432` by default) there.
7. Run `npm start` and open `http://localhost:3000`. The admin page is `http://localhost:3000/admin.html`.

Running `schema.sql` again deletes all saved data and creates empty tables.
