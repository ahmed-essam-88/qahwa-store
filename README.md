# QAHWA

An Arabic/English home-gym shop built with Next.js (App Router): searchable catalogue, item pages, cart, manual-transfer checkout, order confirmation, and an admin area for items and orders.

- Full name in the footer and on the About page: احمد عصام محمد توفيق حسن
- Contact and payment: 01203151804 (Vodafone Cash / InstaPay). Payment is a transfer; orders are confirmed by hand.
- No payment gateway, no card data, no database. Data lives in `data/*.json`; in production it is read and written through the GitHub Contents API when `GH_TOKEN_STORE` is set.
- Admin sign-in: owner email (`ADMIN_EMAIL`) plus `ADMIN_PASSWORD`.
- Arabic UI uses El Messiri; `/ar` renders RTL.
