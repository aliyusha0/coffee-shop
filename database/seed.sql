-- seed.sql: adds the first 12 cards. Run it once, after schema.sql.

INSERT INTO items (name, category, price, old_price, image, description) VALUES
  ('Americano',        'coffee',   2500, NULL, 'images/hero.svg',       'A classic coffee with a rich aroma and a smooth, bold taste'),
  ('Espresso',         'coffee',   2000, NULL, 'images/cappuccino.svg', 'A small but powerful shot with an intense flavor and rich crema'),
  ('Cappuccino',       'coffee',   2800, NULL, 'images/cappuccino.svg', 'Espresso with steamed milk and a thick layer of silky foam'),
  ('Lavender raf',     'coffee',   2500, NULL, 'images/raf.svg',        'Cream, vanilla and lavender'),
  ('Glace',            'cold',     2500, NULL, 'images/iced.svg',       'Chilled coffee with a scoop of ice cream'),
  ('Iced latte',       'cold',     1500, NULL, 'images/iced.svg',       'Double espresso, cold milk and ice'),
  ('Matcha',           'tea',       900, 2500, 'images/matcha.svg',     'Green tea with a fresh, earthy flavor and a creamy texture'),
  ('Bubble Tea',       'tea',      3000, NULL, 'images/matcha.svg',     'Sweet tea with milk and chewy tapioca pearls'),
  ('Pumpkin latte',    'seasonal', 1800, 2200, 'images/pumpkin.svg',    'Spiced pumpkin, cinnamon and nutmeg'),
  ('Butter croissant', 'dessert',   900, NULL, 'images/croissant.svg',  'Baked every morning with real butter'),
  ('Flat white',       'coffee',   2600, NULL, 'images/cappuccino.svg', 'Double espresso with a thin layer of velvety milk'),
  ('Cinnamon latte',   'seasonal', 2300, NULL, 'images/pumpkin.svg',    'Espresso, warm milk and a pinch of cinnamon');

-- Seed sample delivery inquiries for testing the Contact Us form

INSERT INTO delivery_inquiries (name, phone, email, message) VALUES
  ('Timur Nurlanov', '+7 702 554-12-90', 'timur.nurlanov@example.com', 'I would like to check the delivery status of order #1042. Has it been handed to the courier yet?'),
  ('Maxim Petrov', '+7 705 643-22-91', 'maxim.petrov@example.org', 'Good afternoon! Will the courier have change for 10,000 tenge if I pay in cash?'),
  ('Elena Sokolova', '+7 702 918-33-05', 'elena.sokolova@example.com', 'Thank you for the previous delivery! Everything arrived hot in 20 minutes, I want to reorder.'),
  ('Sanzhar Muratov', '+7 701 774-19-82', 'sanzhar.muratov@example.kz', 'Hello! Can I pay for my order via QR transfer upon delivery?'),
  ('Igor Volkov', '+7 705 119-40-73', 'igor.volkov@example.org', 'Good afternoon! Do you deliver sugar-free desserts along with coffee?');
