CREATE TABLE IF NOT EXISTS products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  brand VARCHAR(120) NOT NULL,
  category VARCHAR(80) NOT NULL,
  price INT NOT NULL,
  rating DECIMAL(2,1) NOT NULL DEFAULT 0.0,
  review_count INT NOT NULL DEFAULT 0,
  specs_json JSON NULL,
  pros_json JSON NULL,
  cons_json JSON NULL,
  source_url VARCHAR(500) NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO products (id, name, brand, category, price, rating, review_count, specs_json, pros_json, cons_json, source_url)
VALUES
  (101, 'Baby Carrier A', 'Comfy', 'carrier', 129000, 4.5, 210, JSON_OBJECT('weight', '720g', 'material', 'Cotton'), JSON_ARRAY('착용감 좋음', '가벼움'), JSON_ARRAY('가격이 조금 높음'), 'https://example.com/products/101'),
  (205, 'Baby Stroller B', 'MoveX', 'stroller', 259000, 4.8, 412, JSON_OBJECT('weight', '6.2kg', 'fold', 'one-touch'), JSON_ARRAY('주행 안정성', '접기 쉬움'), JSON_ARRAY('부피가 큼'), 'https://example.com/products/205'),
  (309, 'Baby Bottle Warmer C', 'Warmy', 'warmer', 59000, 4.2, 158, JSON_OBJECT('power', '220V', 'mode', '3-step'), JSON_ARRAY('가성비 좋음'), JSON_ARRAY('가열 속도 보통'), 'https://example.com/products/309')
ON DUPLICATE KEY UPDATE
  name = VALUES(name),
  brand = VALUES(brand),
  category = VALUES(category),
  price = VALUES(price),
  rating = VALUES(rating),
  review_count = VALUES(review_count),
  specs_json = VALUES(specs_json),
  pros_json = VALUES(pros_json),
  cons_json = VALUES(cons_json),
  source_url = VALUES(source_url);
