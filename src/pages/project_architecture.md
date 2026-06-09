# Project Architecture, File Mapping & Connectivity Guide

This reference document explains the communication mechanism, codebase structure, impact of changes, and key development challenges for your MERN stack application.

---

## ⚡ How Frontend Connects to Backend

Yes, the connection is established via **Axios** (a promise-based HTTP client). 

### 1. The Axios Gateway
All frontend REST API requests pass through a single gateway file: [apiService.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/services/apiService.js).
* **Base URL**: It hits the server running at `http://localhost:5000/api`.
* **JWT Authorization Headers**: The helper function `getHeaders()` fetches the user's session token (`cc_token`) from `localStorage` and automatically attaches it as a `Bearer` token inside the request headers:
  ```javascript
  const getHeaders = () => {
    const token = localStorage.getItem('cc_token');
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };
  ```

### 2. Request-Response Sequence Diagram
```mermaid
sequenceDiagram
    participant UI as React Component (e.g., Checkout.jsx)
    participant Context as React Context (e.g., OrderContext.jsx)
    participant API as apiService (Axios)
    participant Backend as Express API (server.js)
    participant DB as Database (MongoDB / local_db.json)

    UI->>Context: Click "Place Order" (placeOrder(data))
    Context->>API: Calls apiService.placeOrder(orderData)
    API->>Backend: HTTP POST /api/orders (with JWT Bearer token)
    Backend->>DB: Validates session & creates Order document
    DB-->>Backend: Returns saved Order
    Backend-->>API: HTTP 201 Created (Success & Order Details)
    API-->>Context: Returns response data
    Context-->>UI: Updates UI state (Redirects to /order-success/:id)
```

---

## 📁 Frontend Directory Map

### Core Architecture Files

| File | Purpose / Role | What happens if you edit this? (Effects) |
| :--- | :--- | :--- |
| [apiService.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/services/apiService.js) | Acts as the central Axios interface for auth, orders, tracking, and payments. | Changing backend routes here will affect all corresponding components that communicate with the server. |
| [AuthContext.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/context/AuthContext.jsx) | Manages login state, JWT session storage (`localStorage`), modal triggers, and user verification. | Editing this changes how profiles are loaded, logged out, or cached. If broken, login screens and checkout restrictions will fail. |
| [CartContext.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/context/CartContext.jsx) | Handles local storage cache of shopping items, quantities, totals, additions, and subtractions. | If modified, the checkout prices, cart drawers, and items quantities might display incorrectly or fail to persist. |
| [OrderContext.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/context/OrderContext.jsx) | Manages checkout state, tracking status retrieval, and communications with the order REST API. | Changes here affect the payment initiation steps, success redirection, and live stage tracker states. |
| [AppRoutes.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/routes/AppRoutes.jsx) | Declares client storefront paths and admin dashboard routes. | Adding or modifying routes here alters the URL structure and navigation mapping. |

### Page and UI Files

| File | Purpose / Role | What happens if you edit this? (Effects) |
| :--- | :--- | :--- |
| [Home.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/pages/Home.jsx) | The primary landing page showcasing banners, benefits, reviews, FAQs, and product catalog. | Changing contents here alters what users see first. Editing currency symbols or catalog maps here reshapes the storefront. |
| [Checkout.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/pages/Checkout.jsx) | Collects shipping forms, initiates Razorpay SDK, and handles mock fallback payments. | Editing this alters checkout fields (+91, Indian names), Razorpay integrations, or mock payment confirmations. |
| [OrderTracking.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/pages/OrderTracking.jsx) | Fetches order logs by ID and prints a timeline (Placed, Packed, Shipped, Delivered). | Modifying this changes how customers query and visualize their delivery status. |
| [AdminLayout.jsx](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/frontend/src/layouts/AdminLayout.jsx) | Wraps all `/admin` routes. Controls sidebar and forces admin role restrictions on users. | If altered, user permissions checks might break, or layout sidebar navigation elements will shift. |

---

## 📁 Backend Directory Map

### Core Configuration & API Entry

| File | Purpose / Role | What happens if you edit this? (Effects) |
| :--- | :--- | :--- |
| [server.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/server.js) | Server entry point. Sets up Express, mounts middleware (CORS, body parser), and exposes API routers. | Altering this configures backend ports, mounts new routes, or changes global middleware configurations. |
| [db.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/config/db.js) | Configures MongoDB Mongoose link. Handles graceful timeouts and switches to offline fallback. | Modifying this controls database connections. Disabling this will toggle the offline file-mode behavior. |

### Models (Database Schema & Proxies)

| File | Purpose / Role | What happens if you edit this? (Effects) |
| :--- | :--- | :--- |
| [User.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/models/User.js) | User schema proxy. Connects to MongoDB `User` collection or falls back to JSON file. | Adding fields here (like birthday or secondary phone) modifies the schema, requiring mock driver changes. |
| [Product.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/models/Product.js) | Product schema proxy. | Alters the product schema rules. Changes catalog information models. |
| [Order.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/models/Order.js) | Order schema proxy. | Alters order billing and delivery fields. Modifying items schemas changes how invoices are saved. |
| [mockDriver.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/models/mockDriver.js) | Custom file-based DB driver writing to [local_db.json](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/local_db.json). | Handles offline persisting. If modified, local data writing structure or document functions change. |

### Controllers (Endpoint Logic)

| File | Purpose / Role | What happens if you edit this? (Effects) |
| :--- | :--- | :--- |
| [authController.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/controllers/authController.js) | Houses OTP generation, SMS integrations, verification rules, role promotions, and JWT signing. | Changes here affect how verification codes are checked. It also handles the admin/demo bypass validations. |
| [productController.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/controllers/productController.js) | Controls product fetching, updates, and database catalog seeding. | Changing the seed payload here updates what product is created when starting on a blank database. |
| [orderController.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/controllers/orderController.js) | Manages order creation, admin tracking state changes, stock deduction, and lists orders. | Changing status hooks here changes how orders transition from "Placed" to "Delivered". |
| [paymentController.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/controllers/paymentController.js) | Handles Razorpay SDK calls (generating orders in paise) and validating HMAC hash callbacks. | Changing this alters payment logic (sandbox fallback vs live Razorpay callbacks). |

---

## ⚠️ Key Challenges You May Face

1. **State Synchronization between Offline JSON and MongoDB**:
   * **Challenge**: The local `local_db.json` and the MongoDB server are independent. If you write orders to the local JSON file while offline, they won't automatically sync to MongoDB when it comes online.
   * **Insight**: For production development, make sure to start your local MongoDB database service, which will automatically turn off the JSON file driver proxy and read/write to the standard database.

2. **JWT Token Secret Expirations**:
   * **Challenge**: When the backend server restarts, if the environment secret `JWT_SECRET` is not set inside `.env`, it defaults to `'fallback_secret_key'`.
   * **Insight**: Make sure to declare a constant `JWT_SECRET` in your `.env` so that active sessions remain authorized when the backend is restarted.

3. **CORS Restrictions**:
   * **Challenge**: Express mounts a CORS block to prevent cross-site request forgery.
   * **Insight**: If you deploy the backend to a different port or server, ensure you adjust the `origin` configurations inside [server.js](file:///c:/Users/anujd/OneDrive/Desktop/cofee_candy/backend/server.js) to match the host frontend.

4. **Razorpay Key Configurations**:
   * **Challenge**: If the Razorpay key or secret are missing in `.env`, the server operates in a sandbox payment fallback.
   * **Insight**: To test actual payments, place valid merchant credentials inside your `.env` and transition `NODE_ENV` to `'live'`.
