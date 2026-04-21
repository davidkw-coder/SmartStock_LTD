# SmartStock Ltd — Backend API

A production-ready REST API for a wholesale electronics stock management system built with **Node.js**, **Express.js**, and **MySQL**.

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                  # MySQL connection pool
├── controllers/
│   ├── authController.js      # Register / Login / Profile
│   ├── productController.js   # Product CRUD
│   ├── supplierController.js  # Supplier CRUD
│   ├── stockEntryController.js# Stock entry + stock update
│   ├── saleController.js      # Sale + stock deduction
│   └── reportController.js    # Reporting endpoints
├── middlewares/
│   ├── auth.js                # JWT protect + authorize
│   ├── errorHandler.js        # Global error handler
│   └── validate.js            # express-validator checker
├── models/
│   ├── userModel.js
│   ├── productModel.js
│   ├── supplierModel.js
│   ├── stockEntryModel.js
│   └── saleModel.js
├── routes/
│   ├── authRoutes.js
│   ├── productRoutes.js
│   ├── supplierRoutes.js
│   ├── stockEntryRoutes.js
│   ├── saleRoutes.js
│   └── reportRoutes.js
├── utils/
│   └── responseHelper.js      # Consistent API responses
├── app.js                     # Express app setup
├── server.js                  # Entry point
├── schema.sql                 # Database schema
├── seed.sql                   # Sample data
└── .env                       # Environment variables
```

---

## ⚡ Quick Start

### 1. Prerequisites
- Node.js 18+
- MySQL 8.0+

### 2. Set up the database

Open MySQL and run:
```sql
source /path/to/backend/schema.sql
source /path/to/backend/seed.sql
```
Or using the CLI:
```bash
mysql -u root -p < schema.sql
mysql -u root -p < seed.sql
```

### 3. Configure environment

Edit `.env` and update your MySQL password:
```env
DB_PASSWORD=your_mysql_password
JWT_SECRET=change_this_to_a_strong_secret
```

### 4. Install dependencies
```bash
npm install
```

### 5. Run the server

**Development** (auto-restart with nodemon):
```bash
npm run dev
```

**Production:**
```bash
npm start
```

Server starts at: **http://localhost:5000**

---

## 🔐 Authentication

All routes (except register/login) require a Bearer JWT token.

### Register
```
POST /api/auth/register
Body: { "name": "John", "email": "john@example.com", "password": "Password123", "role": "staff" }
```

### Login
```
POST /api/auth/login
Body: { "email": "admin@smartstock.rw", "password": "Password123" }
```
Returns `token` — include it in all subsequent requests:
```
Authorization: Bearer <token>
```

### Get Profile
```
GET /api/auth/me
Headers: Authorization: Bearer <token>
```

**Seeded admin credentials:**
- Email: `admin@smartstock.rw`
- Password: `Password123`

---

## 📡 API Endpoints

### Products
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/products` | Create product |
| GET | `/api/products` | Get all products |
| GET | `/api/products/:id` | Get single product |
| PUT | `/api/products/:id` | Update product |
| DELETE | `/api/products/:id` | Delete product |

### Suppliers
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/suppliers` | Create supplier |
| GET | `/api/suppliers` | Get all suppliers |
| GET | `/api/suppliers/:id` | Get single supplier |
| PUT | `/api/suppliers/:id` | Update supplier |
| DELETE | `/api/suppliers/:id` | Delete supplier |

### Stock Entries
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/stock` | Add stock (updates product stock) |
| GET | `/api/stock` | List all stock entries |

### Sales
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/sales` | Create sale (deducts stock) |
| GET | `/api/sales` | List all sales |

### Reports
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports/low-stock` | Products below reorder level |
| GET | `/api/reports/sales` | Sales totals grouped by product |
| GET | `/api/reports/stock-history/:product_id` | Full stock history for a product |

---

## 📮 Postman Testing Guide

1. **Import**: Create a new collection in Postman
2. **Set base URL**: `http://localhost:5000/api`
3. **Login first** → copy the `token` from the response
4. **Set Auth**: In Collection → Authorization → Bearer Token → paste the token

### Example: Create a Product
```json
POST /api/products
{
  "name": "Samsung Galaxy S24",
  "description": "Latest flagship phone",
  "category": "Smartphones",
  "unit_price": 950000,
  "reorder_level": 5
}
```

### Example: Add Stock Entry
```json
POST /api/stock
{
  "product_id": 1,
  "supplier_id": 1,
  "quantity": 50,
  "cost_per_unit": 400000,
  "batch_number": "BATCH-2026-01",
  "notes": "New shipment"
}
```

### Example: Record a Sale
```json
POST /api/sales
{
  "product_id": 1,
  "quantity": 5,
  "selling_price_per_unit": 450000,
  "buyer_info": "MTN Rwanda",
  "invoice_number": "INV-2026-100"
}
```

---

## 🔴 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request / Validation Error / Insufficient Stock |
| 401 | Unauthorized (missing/invalid token) |
| 403 | Forbidden (insufficient role) |
| 404 | Not Found |
| 409 | Conflict (duplicate entry) |
| 500 | Internal Server Error |
