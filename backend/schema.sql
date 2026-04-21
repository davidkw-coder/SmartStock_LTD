-- ============================================================
--  SmartStock Ltd — Full Database Schema
--  MySQL 8.0+ compatible
--  Run this ONCE to create all tables
-- ============================================================

CREATE DATABASE IF NOT EXISTS smartstock_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE smartstock_db;

-- ── 1. Users (Authentication) ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  user_id    INT           NOT NULL AUTO_INCREMENT,
  name       VARCHAR(100)  NOT NULL,
  email      VARCHAR(150)  NOT NULL UNIQUE,
  password   VARCHAR(255)  NOT NULL,
  role       ENUM('admin','staff') NOT NULL DEFAULT 'staff',
  created_at TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (user_id)
) ENGINE=InnoDB;

-- ── 2. Products ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS products (
  product_id    INT            NOT NULL AUTO_INCREMENT,
  name          VARCHAR(150)   NOT NULL,
  description   TEXT,
  category      VARCHAR(100),
  unit_price    DECIMAL(12,2)  NOT NULL,
  reorder_level INT            NOT NULL DEFAULT 10,
  current_stock INT            NOT NULL DEFAULT 0,
  created_at    TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at    TIMESTAMP      NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (product_id)
) ENGINE=InnoDB;

-- ── 3. Suppliers ───────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS suppliers (
  supplier_id    INT          NOT NULL AUTO_INCREMENT,
  name           VARCHAR(150) NOT NULL,
  contact_person VARCHAR(100),
  phone          VARCHAR(20),
  email          VARCHAR(150),
  address        TEXT,
  created_at     TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (supplier_id)
) ENGINE=InnoDB;

-- ── 4. Stock Entries (Incoming Stock) ─────────────────────────────────
CREATE TABLE IF NOT EXISTS stock_entries (
  entry_id      INT           NOT NULL AUTO_INCREMENT,
  product_id    INT           NOT NULL,
  supplier_id   INT           NOT NULL,
  quantity      INT           NOT NULL,
  cost_per_unit DECIMAL(12,2),
  -- total_cost is a GENERATED column (stored)
  total_cost    DECIMAL(14,2) GENERATED ALWAYS AS (quantity * cost_per_unit) STORED,
  entry_date    DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  batch_number  VARCHAR(50),
  notes         TEXT,
  PRIMARY KEY (entry_id),
  CONSTRAINT fk_se_product  FOREIGN KEY (product_id)  REFERENCES products  (product_id) ON DELETE RESTRICT,
  CONSTRAINT fk_se_supplier FOREIGN KEY (supplier_id) REFERENCES suppliers (supplier_id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ── 5. Sales (Outgoing Stock) ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS sales (
  sale_id                INT           NOT NULL AUTO_INCREMENT,
  product_id             INT           NOT NULL,
  quantity               INT           NOT NULL,
  selling_price_per_unit DECIMAL(12,2),
  -- total_amount is a GENERATED column (stored)
  total_amount           DECIMAL(14,2) GENERATED ALWAYS AS (quantity * selling_price_per_unit) STORED,
  sale_date              DATETIME      NOT NULL DEFAULT CURRENT_TIMESTAMP,
  buyer_info             VARCHAR(200),
  invoice_number         VARCHAR(50),
  PRIMARY KEY (sale_id),
  CONSTRAINT fk_sale_product FOREIGN KEY (product_id) REFERENCES products (product_id) ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ============================================================
--  Indexes for common queries
-- ============================================================
CREATE INDEX idx_products_category     ON products     (category);
CREATE INDEX idx_stock_entries_product ON stock_entries (product_id);
CREATE INDEX idx_stock_entries_date    ON stock_entries (entry_date);
CREATE INDEX idx_sales_product         ON sales         (product_id);
CREATE INDEX idx_sales_date            ON sales         (sale_date);
