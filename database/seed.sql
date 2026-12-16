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
