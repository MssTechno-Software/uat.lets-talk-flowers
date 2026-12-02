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
| Checkout, delivery fees, taxes & payment | BigCommerce hosted checkout |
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
