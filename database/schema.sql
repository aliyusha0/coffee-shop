-- schema.sql: creates the two tables of the project.
-- Running this file again deletes the old tables and all their data.

DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS delivery_inquiries;

-- the cards on the website (drinks and desserts)
CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    category VARCHAR(30) NOT NULL CHECK (category IN ('coffee', 'cold', 'tea', 'seasonal', 'dessert')),
    price INTEGER NOT NULL CHECK (price > 0),
    old_price INTEGER CHECK (old_price > price), -- NULL = no discount
    image VARCHAR(200) NOT NULL,
    description TEXT NOT NULL
);

-- what visitors send with the form on the delivery page
CREATE TABLE delivery_inquiries (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(25) NOT NULL,
    email VARCHAR(150) NOT NULL,
    message TEXT NOT NULL
);
