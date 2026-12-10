# Coffee shop — team project

Website: https://aliyusha0.github.io/coffee-shop/

## Midterm 2 features

| Feature | Owner | Page | Files |
|---|---|---|---|
| R1 · Burger menu | Team | all pages | js/common.js |
| R2 · Dark / light theme | Team | all pages | js/common.js, css/styles.css |

### All pages - Team 
- The burger menu, dark theme, `common.js`, `styles.css`, and the logos are team work.
- Other team members can add their post-midterm fixes in this section as needed.

### Home page (index.html) - Akimbayeva Aliya
- R3 Drink cards from JSON + filter + search ( js/index.js, data/items.json )
- Extra  Sort by price and name ( js/index.js )
- Bonus fetch from data/items.json (js/index.js)

### Delivery Page (delivery.html) - Yelizaveta Kolkova
- Interactive FAQ accordion, one item open at a time (js/delivery.js) 
- Payment methods loaded from JSON via fetch() (js/delivery.js, data/delivery.json)
- Contact form with validation and a 300-character counter (js/delivery.js)

### About us page (history.html) - Kudaibergen Dariya
-  Added a dynamic image gallery using JSON data and fetch()
- Implemented interactive gallery functionality using JavaScript
- Implemented modal windows for the Principles section, displaying detailed descriptions when users click on an image

### Discount page (discounts.html) -Absaliamova Kamilla
- Extra Countdown timer to the end of the offers, updates every second (js/discount.js)
- Extra Price calculator: price × quantity − discount, updates live on input (js/discount.js).

### Menu page (menu.html) - Bairakimova Galiya
- Shopping cart: add drinks to cart, update item counter, save cart data in localStorage, and reset cart (js/menu.js).
- Drink cards modal: display additional drink information when clicking a card; close modal using the × button, outside click, or Escape key (js/menu.js).
- Scroll-to-top button: appears after scrolling down more than 100px and scrolls back to the top (js/menu.js).

## Post-Midterm Updates & Fixes

### Delivery Page (delivery.html) - Yelizaveta Kolkova
- **Backend & SQL:** Added Express server (`server.js`), delivery route (`routes/delivery.js`), and SQL scripts (`sql/`) to validate inquiries and save them to PostgreSQL.
- **Form & JS:** Updated `public/delivery.js` to submit JSON via `fetch()`, handle errors and statuses, block duplicate clicks during requests, and keep error/counter placement clean.
- **Styles & layout:** Refined delivery page styles and form feedback states.
- **Structure & Git:** Moved frontend files to `public/`, split routes into `routes/`, added `.env.example`, and kept `.env` and `node_modules/` ignored.

## Project Structure
* `public/` - frontend pages, styles, scripts, images, and JSON data
* `routes/` - backend API routes (for example, `routes/delivery.js`)
* `sql/` - SQL scripts to create tables and add initial data
* `server.js` - main server file
* `.env.example` - sample environment variables
* `.env` - local settings and secrets (ignored by Git)

## How to Run Locally
1. Clone the repo and open the project folder.
2. Run `npm install` to install all packages from `package.json`.
3. Copy `.env.example` to `.env` and add your PostgreSQL credentials and port (`3000` by default).
4. Create the database in PostgreSQL and run the SQL scripts from `sql/`.
5. Run `node server.js` and open `http://localhost:3000`.