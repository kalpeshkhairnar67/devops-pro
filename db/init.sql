@'
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  price INTEGER NOT NULL,
  category VARCHAR(50) NOT NULL,
  image TEXT
);

CREATE TABLE IF NOT EXISTS subscribers (
  id SERIAL PRIMARY KEY,
  email VARCHAR(150) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

INSERT INTO products (name, price, category, image) VALUES
('Wireless Headphones', 1499, 'electronics', 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'),
('Smart Watch', 2499, 'electronics', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400'),
('Casual T-Shirt', 599, 'fashion', 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400'),
('Running Shoes', 1999, 'shoes', 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400'),
('Laptop', 45999, 'electronics', 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'),
('Backpack', 999, 'accessories', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400'),
('Sneakers', 1799, 'shoes', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400'),
('Sunglasses', 799, 'accessories', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400');
'@ | Set-Content -Encoding utf8 db\init.sql