-- ============================================================
--  SmartStock Ltd — Sample Seed Data
--  Run AFTER schema.sql
-- ============================================================

USE smartstock_db;

-- ── Users (passwords are bcrypt hashes of "Password123") ──────────────
INSERT INTO users (name, email, password, role) VALUES
  ('Admin User',    'admin@smartstock.rw', '$2a$12$A9l5RyQHfpXjPmBIGJQGnuJHlh6cG8bGN7K0Qy1JklMrb7m3T8E4a', 'admin'),
  ('Jean Claude',   'jean@smartstock.rw',  '$2a$12$A9l5RyQHfpXjPmBIGJQGnuJHlh6cG8bGN7K0Qy1JklMrb7m3T8E4a', 'staff'),
  ('Marie Uwase',   'marie@smartstock.rw', '$2a$12$A9l5RyQHfpXjPmBIGJQGnuJHlh6cG8bGN7K0Qy1JklMrb7m3T8E4a', 'staff');

-- ── Suppliers ─────────────────────────────────────────────────────────
INSERT INTO suppliers (name, contact_person, phone, email, address) VALUES
  ('TechSource Rwanda',  'Alain Mugisha',  '+250788100001', 'alain@techsource.rw',  'KG 7 Ave, Kigali'),
  ('ElectroPro Africa',  'Grace Niyonzima','+250788100002', 'grace@electropro.rw',  'KN 5 St, Nyarugenge'),
  ('GlobalTech Imports', 'Eric Habimana',  '+250788100003', 'eric@globaltech.rw',   'KK 15 Rd, Gasabo');

-- ── Products ──────────────────────────────────────────────────────────
INSERT INTO products (name, description, category, unit_price, reorder_level, current_stock) VALUES
  ('Samsung 65" 4K TV',   'Ultra HD Smart TV with HDR',       'Televisions',    450000.00, 5,   0),
  ('HP Laptop 15s',       'Intel i5, 8GB RAM, 512GB SSD',     'Laptops',        620000.00, 3,   0),
  ('iPhone 15 Pro',       '256GB, Titanium Finish',            'Smartphones',    1200000.00, 5,  0),
  ('Sony Headphones WH',  'Noise Cancelling Wireless',        'Audio',           85000.00, 10,   0),
  ('Logitech Webcam C920','Full HD 1080p USB Camera',         'Accessories',     35000.00, 15,   0),
  ('UPS 1500VA',          'Power Backup for Electronics',     'Power',           75000.00, 5,    0),
  ('USB-C Hub 7-in-1',    'HDMI, USB 3.0, SD Card Reader',   'Accessories',     18000.00, 20,   0),
  ('Printer HP LaserJet', 'Monochrome Laser, Wi-Fi enabled',  'Printers',        145000.00, 3,   0);

-- ── Stock Entries (will increase current_stock) ───────────────────────
-- NOTE: In the real app, stock is updated via the API (which uses triggers via controller).
-- Here we manually set current_stock and seed the stock_entries table.

INSERT INTO stock_entries (product_id, supplier_id, quantity, cost_per_unit, entry_date, batch_number, notes) VALUES
  (1, 1, 20, 400000.00, '2026-01-10 09:00:00', 'BATCH-TV-001', 'First stock of Samsung TVs'),
  (2, 2, 15, 580000.00, '2026-01-12 10:30:00', 'BATCH-HP-001',  'HP laptops initial stock'),
  (3, 1, 30, 1100000.00,'2026-01-15 08:00:00', 'BATCH-IP-001',  'iPhone 15 Pro shipment'),
  (4, 3, 50, 75000.00,  '2026-01-18 11:00:00', 'BATCH-SN-001',  'Sony headphones bulk order'),
  (5, 2, 100,30000.00,  '2026-01-20 14:00:00', 'BATCH-LC-001',  'Logitech webcam stock'),
  (6, 3, 25, 65000.00,  '2026-02-01 09:30:00', 'BATCH-UP-001',  'UPS units'),
  (7, 1, 80, 15000.00,  '2026-02-05 10:00:00', 'BATCH-HB-001',  'USB hubs'),
  (8, 2, 10, 130000.00, '2026-02-10 09:00:00', 'BATCH-PR-001',  'Printers');

-- Update current_stock to reflect the stock entries above
UPDATE products SET current_stock = 20 WHERE product_id = 1;
UPDATE products SET current_stock = 15 WHERE product_id = 2;
UPDATE products SET current_stock = 30 WHERE product_id = 3;
UPDATE products SET current_stock = 50 WHERE product_id = 4;
UPDATE products SET current_stock = 100 WHERE product_id = 5;
UPDATE products SET current_stock = 25 WHERE product_id = 6;
UPDATE products SET current_stock = 80 WHERE product_id = 7;
UPDATE products SET current_stock = 10 WHERE product_id = 8;

-- ── Sales ─────────────────────────────────────────────────────────────
INSERT INTO sales (product_id, quantity, selling_price_per_unit, sale_date, buyer_info, invoice_number) VALUES
  (1,  2, 450000.00, '2026-02-20 10:00:00', 'Hotel des Mille Collines', 'INV-2026-001'),
  (2,  3, 620000.00, '2026-02-21 11:30:00', 'University of Rwanda',     'INV-2026-002'),
  (3,  5, 1200000.00,'2026-02-22 09:00:00', 'Individual — Kigali',      'INV-2026-003'),
  (4, 10, 85000.00,  '2026-03-01 14:00:00', 'Airtel Rwanda Office',     'INV-2026-004'),
  (5, 20, 35000.00,  '2026-03-05 10:00:00', 'BK Arena IT Dept',         'INV-2026-005'),
  (7, 15, 18000.00,  '2026-03-10 15:00:00', 'Individual — Musanze',     'INV-2026-006'),
  (8,  2, 145000.00, '2026-03-15 09:30:00', 'RISA Rwanda',              'INV-2026-007');

-- Update current_stock to reflect the sales above
UPDATE products SET current_stock = current_stock - 2  WHERE product_id = 1;
UPDATE products SET current_stock = current_stock - 3  WHERE product_id = 2;
UPDATE products SET current_stock = current_stock - 5  WHERE product_id = 3;
UPDATE products SET current_stock = current_stock - 10 WHERE product_id = 4;
UPDATE products SET current_stock = current_stock - 20 WHERE product_id = 5;
UPDATE products SET current_stock = current_stock - 15 WHERE product_id = 7;
UPDATE products SET current_stock = current_stock - 2  WHERE product_id = 8;

-- ── Final stock state (for reference) ─────────────────────────────────
-- product 1: 18 units  (reorder: 5)  → OK
-- product 2: 12 units  (reorder: 3)  → OK
-- product 3: 25 units  (reorder: 5)  → OK
-- product 4: 40 units  (reorder: 10) → OK
-- product 5: 80 units  (reorder: 15) → OK
-- product 6: 25 units  (reorder: 5)  → OK
-- product 7: 65 units  (reorder: 20) → OK
-- product 8:  8 units  (reorder: 3)  → OK

SELECT 'Seed data loaded successfully!' AS status;
