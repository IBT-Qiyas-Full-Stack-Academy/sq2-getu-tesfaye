# Addis Eats

A small two-part web app: customer ordering site and admin dashboard. All data is stored in browser storage (localStorage / sessionStorage). No backend required.

How to run
1. Clone the repository and keep the folder structure intact.
2. Open index.html for the customer site.
3. Open admin-login.html for the admin; default demo credentials: admin / password123.

Features implemented
- Customer: browse menu, live search, category filter, add to cart, update quantity, remove, live total, cart persistence, checkout form + validation, order confirmation, loading/empty/error states, responsive design.
- Admin: login (sessionStorage), dashboard analytics, top-level CRUD for dishes, view/update/delete orders, data seeding on first run from data/menu.json, logout.

LocalStorage keys used
- addiseats_menu
- addiseats_orders
- addiseats_cart
- addiseats_favorites
- addiseats_theme
- adminLoggedIn (sessionStorage)

Notes
- Replace demo images in images/ for better portfolio visuals.
- For deployment: push to GitHub and enable GitHub Pages on the branch; site will be available at username.github.io/repo.