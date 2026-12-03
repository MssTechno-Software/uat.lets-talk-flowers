
# Let's Talk Flowers 🌸

An online flower shopping platform for **Let's Talk Flowers**, serving Toronto and the Greater Toronto Area (GTA).

Built using React, Vite, JavaScript, and CSS, with BigCommerce integrated as the e-commerce backend through the Storefront GraphQL API.

---

## 1. Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend application |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive layouts |
| BigCommerce | E-commerce backend |
| Storefront GraphQL API | Frontend and backend communication |
| Vercel | Application hosting |

---

## 2. Project Architecture

The application uses React for the frontend and BigCommerce for e-commerce operations.

```text
Customer
   |
   v
React + Vite Frontend
   |
   v
API Integration Layer
   |
   v
/api/graphql
   |
   v
Server-side GraphQL Proxy
   |
   v
BigCommerce Storefront GraphQL API
   |
   v
BigCommerce Store
```

---

## 3. BigCommerce Integration

BigCommerce is the primary e-commerce backend. Product information, categories, cart operations, customer accounts, and checkout functionality are connected through the Storefront GraphQL API.

### 3.1 Store Configuration

The application connects to BigCommerce using:

- Store Hash
- Channel ID
- Storefront API Token

### 3.2 Product Management

Product information is retrieved directly from BigCommerce.

- Product names
- Product descriptions
- Product prices
- Product images
- Product availability
- Inventory information
- Product options
- Product variations
- Delivery date options

### 3.3 Category Management

Categories and collections are retrieved from BigCommerce.

- Main categories
- Subcategories
- Occasion categories
- Category images
- Category banners
- Category-based product collections
- Christmas collections

### 3.4 Shopping Cart

Shopping cart operations are managed through the BigCommerce Cart API.

- Create cart
- Add products
- Update quantities
- Remove products
- Select product options
- Retrieve cart information

The cart ID is maintained in the browser.

### 3.5 Checkout

The application uses BigCommerce hosted checkout.

- Customer delivery information
- Delivery fees
- Taxes
- Order details
- Payment processing

### 3.6 Customer Accounts

Customer account functionality is integrated with BigCommerce.

- Customer registration
- Customer sign-in
- Customer session management
- Customer order history

### 3.7 Wishlist

Wishlist functionality supports both guest and registered customers.

- Guest wishlist information is stored in the browser.
- Signed-in customer wishlist information is managed through BigCommerce.
- Guest wishlist items are merged into the customer account during sign-in.

### 3.8 Product Search and Filtering

Product discovery is connected to BigCommerce search.

- Product search
- Product sorting
- Price filtering
- Product listings

### 3.9 Newsletter

Newsletter subscriptions are connected to BigCommerce.

- Homepage newsletter subscription
- Footer newsletter subscription

---

## 4. Frontend Project Structure

```text
lets-talk-flowers/
│
├── api/
│   └── graphql.js
│
├── server/
│   └── graphqlProxy.js
│
├── public/
│
├── src/
│   │
│   ├── api/
│   │   ├── bigcommerce.js
│   │   └── catalog.js
│   │
│   ├── assets/
│   │   └── images/
│   │
│   ├── components/
│   │
│   ├── data/
│   │   ├── navigation.js
│   │   ├── site.js
│   │   ├── heroSlides.js
│   │   └── media.js
│   │
│   ├── pages/
│   │
│   ├── store/
│   │   └── StoreContext.jsx
│   │
│   ├── styles/
│   │
│   └── theme/
│       └── themeConfig.js
│
├── .env.local
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
├── vercel.json
└── README.md
```

---

## 5. Folder and File Responsibilities

### API Layer

| File | Responsibility |
|---|---|
| `src/api/bigcommerce.js` | BigCommerce GraphQL queries and mutations |
| `src/api/catalog.js` | Product catalog and category logic |
| `api/graphql.js` | Production GraphQL API endpoint |
| `server/graphqlProxy.js` | Server-side GraphQL proxy |

### Assets

| Location | Responsibility |
|---|---|
| `src/assets/images/` | Original website images and WebP images |
| `src/data/media.js` | Image asset mapping |

### Data Configuration

| File | Responsibility |
|---|---|
| `src/data/navigation.js` | Navigation, mega menus, footer links, delivery cities |
| `src/data/site.js` | Store contact details, address, phone, email, and hours |
| `src/data/heroSlides.js` | Homepage hero carousel content |
| `src/theme/themeConfig.js` | Seasonal homepage theme configuration |

### State Management

**src/store/StoreContext.jsx**

Manages shared application state:

- Cart
- Customer information
- Wishlist
- Toast notifications
- UI animations

### Pages and Components

| Folder | Responsibility |
|---|---|
| `src/pages/` | Website pages and page-level functionality |
| `src/components/` | Reusable React components |
| `src/styles/` | Website styling and responsive layouts |

---

## 6. Website Sections

| Section | Functionality |
|---|---|
| Homepage | Hero carousel, featured products, categories, and collections |
| Shop | Product browsing and listings |
| Categories | Category-based product browsing |
| Occasions | Occasion-based flower collections |
| Product Details | Product images, descriptions, prices, and options |
| Shopping Cart | Add, update, and remove products |
| Checkout | BigCommerce hosted checkout |
| Wishlist | Saved products |
| Customer Account | Registration, sign-in, and order history |
| Gift Cards | Gift card information |
| Event Quotes | Event-related quote requests |
| Contact | Store contact information |
| Policies | Store policy information |

---

## 7. BigCommerce Data Management

| Data | Source |
|---|---|
| Products | BigCommerce Products |
| Prices | BigCommerce Products |
| Product Images | BigCommerce Products |
| Product Options | BigCommerce Product Options |
| Inventory | BigCommerce Inventory |
| Categories | BigCommerce Product Categories |
| Category Images | BigCommerce Category Images |
| Shopping Cart | BigCommerce Cart |
| Customer Accounts | BigCommerce Customers |
| Order History | BigCommerce Orders |
| Newsletter Subscribers | BigCommerce Newsletter |

---

## 8. Additional Functionality

| Feature | Implementation |
|---|---|
| Seasonal Homepage | Theme configuration |
| Christmas Experience | BigCommerce categories and seasonal theme |
| Delivery City Selection | Browser storage |
| Event Quote Requests | Email application |
| Contact Requests | Email application |

---

## 9. Local Development

### Prerequisites

- Node.js
- npm
- Git

### Install Dependencies

```bash
npm install
```

### Environment Variables

Create a `.env.local` file in the project root.

```env
BIGCOMMERCE_STORE_HASH=your_store_hash
BIGCOMMERCE_CHANNEL_ID=your_channel_id
BIGCOMMERCE_STOREFRONT_TOKEN=your_storefront_token
```

### Run Development Server

```bash
npm run dev
```

Open:

http://localhost:5173

### Production Build

```bash
npm run build
```

---

## 10. Project Information

| Item | Details |
|---|---|
| Project Name | Let's Talk Flowers |
| Project Type | Online Flower Shopping Website |
| Frontend | React + Vite |
| Programming Language | JavaScript |
| Styling | CSS |
| E-commerce Platform | BigCommerce |
| API Integration | Storefront GraphQL API |
| Hosting | Vercel |
| Target Location | Toronto & Greater Toronto Area (GTA) |

---

**Let's Talk Flowers**  
Toronto, Ontario, Canada
