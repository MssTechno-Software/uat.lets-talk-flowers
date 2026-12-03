# Let's Talk Flowers

Online flower shop for Let's Talk Flowers (Toronto & GTA), built with React + Vite (plain JavaScript and CSS).
The design matches the original Let's Talk Flowers site. All products, prices, photos, options, cart, checkout and
customer accounts come **live from the BigCommerce store** through the Storefront GraphQL API.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173.

`.env.local` must contain (it is git-ignored — never commit it):

```
BIGCOMMERCE_STORE_HASH=...
BIGCOMMERCE_CHANNEL_ID=...
BIGCOMMERCE_STOREFRONT_TOKEN=...
```

## How the BigCommerce connection works

The storefront token is a **private, server-side token**. The browser never sees it:

```
browser ──POST /api/graphql──▶ proxy (adds the token) ──▶ BigCommerce Storefront GraphQL
```

- **Development / `npm run preview`:** the Vite server proxy in `vite.config.js`.
- **Production:** `server/graphqlProxy.js`, a dependency-free handler (standard `Request` → `Response`). It only
  accepts JSON POSTs up to 100 KB, forwards only the headers BigCommerce needs (a browser `Origin` would make
  BigCommerce reject the private token) and passes on the signed-in customer's own session token.
  It also only forwards the site's own GraphQL operations (`ALLOWED_OPERATIONS` — **add a new operation's name
  there when you add one**; `npm test` fails if you forget), refuses introspection, and rate-limits sign-in,
  sign-up, newsletter and quote requests per IP. Those limits are per server instance, so also enable your
  host's rate limiting / firewall for `/api/graphql` (e.g. Vercel Firewall).

Never move the token into browser code or into a `VITE_` variable, and never commit `.env*` or `.bigcommerce/`
(both are git-ignored). If a token was ever committed, rotate it in BigCommerce — removing the file from git
does not remove it from the repository history.

### Checks before deploying

```
npm run verify   # check:jsx + test + build
```

- `npm run check:jsx` — fails if a JSX component is used without being imported (which would blank the page
  at runtime and is not caught by the build).
- `npm test` — tests the production GraphQL proxy (allowlist, rate limits, forwarding). No network calls.

### Deploying

**Vercel** (ready to use): `api/graphql.js` is served at `/api/graphql`, and `vercel.json` sends every other path
to the app. Add `BIGCOMMERCE_STORE_HASH`, `BIGCOMMERCE_CHANNEL_ID` and `BIGCOMMERCE_STOREFRONT_TOKEN` under
Project › Settings › Environment Variables. Build command `npm run build`, output directory `dist`.
`vercel.json` also sets the security headers (Content-Security-Policy, HSTS, frame and referrer policies) and
long-term caching for the hashed files in `/assets`. If the site starts loading anything from a new external
domain (fonts, scripts, an embed, an API), add that domain to the Content-Security-Policy or it will be blocked.

**Other hosts:** call `handleGraphqlProxy(request, env)` from a function mounted at `/api/graphql` and rewrite all
other unknown paths to `/index.html`. For example:

- Netlify Functions (v2): `export default (req) => handleGraphqlProxy(req, process.env)` with
  `export const config = { path: '/api/graphql' }`.
- Cloudflare Pages Functions (`functions/api/graphql.js`):
  `export const onRequestPost = ({ request, env }) => handleGraphqlProxy(request, env)`.

## What's live from BigCommerce

| Feature | Source |
|---|---|
| Products, prices, photos, descriptions, stock, product options (e.g. "Date of Delivery") | BigCommerce |
| Categories, category banners, collection chips, mega-menu product columns, Christmas carousel | BigCommerce categories (see below) |
| Cart (add, quantity, remove, options) | BigCommerce cart; its id is kept in the browser |
| Checkout, delivery fees, taxes & payment | BigCommerce checkout embedded on `/checkout` (see below) |
| Sign in / create account / order history | BigCommerce customers |
| Wishlist | BigCommerce customer wishlist when signed in; the browser for guests (merged into the account on sign-in) |
| Newsletter (footer and homepage) | BigCommerce newsletter subscribers |
| Search, sort, price filter | BigCommerce search |

There is no placeholder product data: when BigCommerce returns nothing, the section stays visible and says the
collection isn't available online.

### Categories — action needed in BigCommerce

This app's channel ("React Store") is attached to its **own, empty category tree**. The store's real categories
are in the "Lets Talk Flowers" tree, which belongs to the main storefront channel. BigCommerce does not allow a
channel's tree to be switched through the API, so until it is fixed in the control panel, category pages, Shop By
Category / Occasion, the Christmas carousel and the mega-menu product columns show "not available" messages.

Fix in the control panel: **Products › Product Categories**, switch to the React Store channel's tree, then add
the categories (with the same URLs, e.g. `/christmas-holidays/`, `/birthday/`) and assign products. Also give the
categories images (used for the category cards and banners) and make the wedding / funeral subcategories visible.
Everything appears automatically once the API returns the categories.

### Checkout — action needed in BigCommerce

`/checkout` (`src/pages/CheckoutPage.jsx`) shows **BigCommerce's own checkout inside this site** using the official
Checkout SDK (`embedCheckout`). BigCommerce does the shipping address and delivery options (its shipping zones,
prefilled from the bag's delivery check), "billing same as shipping", taxes, promotions, totals and payment through
the configured gateway (Moneris). Card details go into BigCommerce/Moneris fields and never touch this site's code.
The page shows "order confirmed" only after BigCommerce reports the checkout complete **and** the cart is gone
**and** the customer's newest order was placed during this checkout.

**Why it does not load today (verified):** every BigCommerce response for this store — including the checkout URL
returned for embedding (`https://letstalkflowers.ca/session-sync` → `/embedded-checkout`) and the permanent
`store-<hash>.mybigcommerce.com` domain — carries `X-Frame-Options: deny`. That is the store's own setting
(Settings › Security & Privacy › Advanced Security Settings › X-Frame-Options = **Deny**), and it makes every browser
refuse to show BigCommerce's checkout inside any other site. BigCommerce then reports no error; the frame just never
loads. Channel 1's site URL and checkout URL are also both `https://letstalkflowers.ca` (the old site).

Admin steps (Channel 1 stays Channel 1 — no new channel, no payment/shipping changes; needs approval first):

1. X-Frame-Options: change it from **Deny** to **Allow from URL** with this React site's exact origin
   (or disable it). Without this, embedded checkout cannot work on any domain.
2. Domains (only when this React site takes over the public domain): Channel 1's site URL = this site's domain, and
   Channel 1's checkout URL = a subdomain of it, e.g. `https://checkout.letstalkflowers.ca`, with the DNS record
   BigCommerce asks for. Checkout on the same site is required for Safari and browsers that block third-party
   cookies. This moves the old Stencil storefront off the main domain, so plan it as the go-live cutover.
3. If the checkout domain is not one of `letstalkflowers.ca`, `checkout.letstalkflowers.ca` or `*.mybigcommerce.com`,
   add it to `connect-src` and `frame-src` in the Content-Security-Policy in `vercel.json`.
4. Customer sign-in: customers sign in on this site (Storefront GraphQL); the checkout URL created for them carries
   their session.

**Hosted-checkout fallback:** while embedding fails, `/checkout` offers BigCommerce's hosted checkout. Once embedded
checkout is verified working, set the Vercel environment variable `VITE_CHECKOUT_HOSTED_FALLBACK=false` and
redeploy: shoppers then get "Try again" / call-us instead and never leave this site.

**Totals:** the bag's order summary shows BigCommerce's checkout totals for the confirmed delivery address — subtotal,
delivery, discounts/coupons, taxes (store tax settings, by destination) and `grandTotal`. No tax or fee is calculated
in this code. Until delivery is confirmed the total shows a pending state instead of a partial amount. Note: the
store's tax settings currently do not tax the delivery charge (e.g. $75 + $29 delivery to L0H → tax $9.75 = 13% of
$75) — confirm with your accountant; change it only in BigCommerce (Settings › Tax).

Test a full order (and a declined card) with Moneris test mode or a non-production store before go-live.

### Order tracking

Same journey as the live site: customers **sign in** to see their orders (the live site has no guest/order-number
lookup, so neither does this one). `/order-tracking` lists the signed-in customer's orders; `/account/orders/:id`
shows one order; Account › Order History links to both.

- Data comes only from BigCommerce `customer.orders` (Storefront GraphQL, through `/api/graphql` with the customer's
  own session token), so a customer can only ever see their own orders. `site.order` is deliberately not used. No
  order data is stored by this site, and no new API token or scope is needed.
- Status, shipments, carrier, tracking number and tracking link are exactly what staff enter in BigCommerce
  (Orders › Ship items). Unshipped orders show "Your order is being prepared."; shipped orders without a tracking
  number say so instead of inventing one. Wording lives in `src/utils/orderTracking.js`.
- BigCommerce still sends all order / shipment emails as before.

## Not connected

- **Gift cards:** gift certificates are turned off in the store; the page explains this and offers email / phone.
- **Event quote and contact forms:** there is no form backend, so they open the visitor's email app with the
  request filled in, addressed to the shop.
- **Delivery-city picker:** stored in the browser only; it's a convenience, delivery is confirmed at checkout.

## Where to change things

| What | File |
|---|---|
| BigCommerce queries & mutations | `src/api/bigcommerce.js` |
| Listing / category logic | `src/api/catalog.js` |
| Navigation, mega menus, footer links, delivery cities | `src/data/navigation.js` |
| Phone, email, address, hours | `src/data/site.js` |
| Hero slides (text, photos, links) | `src/data/heroSlides.js` |
| Images (originals + WebP copies) | `src/assets/images/`, mapped in `src/data/media.js` |
| Seasonal home theme (Christmas on/off) | `src/theme/themeConfig.js` |
| Cart / customer / wishlist / toasts / animations state | `src/store/StoreContext.jsx` |
| Policy text | `src/pages/PolicyPage.jsx` |
| Pages / components | `src/pages/`, `src/components/` |
| Styles (original design) | `src/styles/ltf-*.css` |

The previous BigCommerce Catalyst (Next.js) version is in git history (commit `0439745`).
