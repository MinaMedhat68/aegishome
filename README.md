# AegisHome

A responsive smart security bundle builder built with React, TypeScript, Vite, Tailwind CSS, Lucide and a self-hosted Inter font. Compare four devices, mix finishes, review discounted pricing and save a configuration for a later visit.

## Run locally

Use Node.js 22.17 or newer in the 22.x line and npm. From the project root run

```sh
npm install
npm run dev
```

Open [localhost:3000](http://localhost:3000). Development and preview both use port 3000. Stop one before starting the other. If the port is busy, Vite exits instead of switching ports. For a reproducible install use `npm ci`.

## Validate and build

```sh
npm test
npm run build
npm run preview
```

The tests use Node's test runner via tsx. They cover independent quantities, non-variant products, zero removal, pricing, saved selections and invalid or unavailable storage. The build type-checks the app and writes static files to `dist/`. Serve them at the site root.

## How it works

- `src/products.json` defines prices in USD, features and available finishes. Images live in `public/`. Use stable product and variant IDs when extending the catalog.
- `src/context.tsx` owns the configuration and save feedback. React Context keeps the dependency count low. A configuration change rerenders all four cards, an acceptable cost for this catalog.
- `src/ProductCard.tsx` binds each stepper to the selected finish. The quantity map is indexed by product ID and variant ID. Switching colors only updates the separate selection map. Devices without options use the internal key `default`.
- `src/bundle.ts` derives the item count, line totals and discount in cents. `src/Summary.tsx` renders every positive quantity, independent of which finish is visible in the card. The header links to the summary and shows the discounted total.
- `src/persistence.ts` writes both maps to `aegishome.bundle.v1` in localStorage on explicit save. Reloading restores the last saved configuration on the same browser profile and origin. Unknown entries and invalid quantities are ignored. Blocked storage leaves the builder usable and displays feedback on save.

## Scope and assumptions

The builder starts empty. The 15% discount applies to every nonempty selection and rounds once on the subtotal. For example, two $99 cameras, one $129 doorbell and one $45 sensor cost $316.20 after discount.

The mockup supplied the device names and prices. Feature descriptions are illustrative. The original SVG illustrations show one representative finish per device. Swatches, text and review lines indicate the actual selected finish. Checkout opens a review dialog only. There is no payment service, order submission or cross-device sync.
