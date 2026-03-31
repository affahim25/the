# The Daily Anirban — Complete News Site Package

এই package-এ আছে:
- Public news portal
- News details page
- Category page
- Gallery, videos, about, contact pages
- Admin login + dashboard
- Local demo mode (Firebase ছাড়াও কাজ করবে)
- Firebase/Firestore ready structure
- YouTube/Facebook embed support

## Demo mode
যদি কিছু configure না করো, তাহলেও site run করবে।
- Local demo login: `admin@example.com`
- Password: `123456`

## Run
VS Code Live Server বা যেকোনো local server দিয়ে project run করো.

## Firebase লাগাতে চাইলে
`assets/js/firebase-config.js` এ নিজের config বসাও।
তারপর Firestore collections বানাও:
- site / home
- site / about
- site / contact
- categories
- news
- editorial_members
- gallery
- videos
- notices
- admins

## Main files
- `index.html` = homepage
- `news.html` = all news
- `article.html` = single article
- `category.html` = category page
- `admin/login.html` = admin login
- `admin/dashboard.html` = admin CMS


## New in Pro Live Build
- Full English admin dashboard
- Direct Cloudinary upload buttons for image fields
- Live Updates collection with homepage live newsroom section
- Breaking bar can automatically mirror published live update headlines
