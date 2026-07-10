# SS Gadget & Exchange Shop — Website

A fast, static (HTML/CSS/JS) catalog + inquiry website for a mobile sell & exchange shop.
Bilingual **English ⇄ Bangla**, WhatsApp/call ordering, phone exchange form, and Google Maps location.

## 📂 Files

| File | What it is |
|------|-----------|
| `index.html` | Home page (hero, categories, featured phones, exchange form, why-us) |
| `shop.html` | All phones with brand / condition / price filters + search |
| `exchange.html` | Trade-in / exchange page with quote form |
| `accessories.html` | Accessories store + repair service (`#repair` section) |
| `contact.html` | Contact details + Google Maps location |
| `assets/css/style.css` | All styling |
| `assets/js/products.js` | **Your product list — edit this to add/remove phones** |
| `assets/js/main.js` | Site logic (menu, language, WhatsApp, filters, form) |

## ✏️ How to edit

### Add / change a phone
Open `assets/js/products.js` and edit the `PHONES` list. Example:

```js
{ id: 21, name: "iPhone 16", brand: "Apple", spec: "256GB · 8GB RAM",
  price: 185000, old: 195000, condition: "new", emoji: "📱", featured: true },
```
- `condition`: `"new"` or `"used"`
- `old`: original price (shows a strikethrough + discount %). Remove it if there's no discount.
- `featured: true` makes it show on the home page.
- To use a **real photo** instead of the emoji, add: `img: "assets/img/iphone16.jpg"`
  (put the image file in a new `assets/img/` folder).

### Change shop info (phone, email, WhatsApp, map)
Open `assets/js/main.js` — edit the `SHOP = { ... }` block at the top.

## 🌍 Language
The EN/BN toggle is in the top-right of every page. Text is stored in `data-en` / `data-bn`
attributes in the HTML. To translate more text, add a `data-bn="..."` attribute next to any `data-en`.

## 🚀 Put it online (free options)
1. **Netlify Drop** — go to app.netlify.com/drop and drag this whole folder in. Done.
2. **GitHub Pages** — push the folder to a GitHub repo, enable Pages.
3. Any web host — upload all files via cPanel / FTP.

## 📱 Contact configured
- WhatsApp / Phone: **01721-928286**
- Email: **ssgadget2024@gmail.com**
- Location: Google Maps link is wired into the Contact page & footer.

> The prices and phone models included are **samples** — update them in `products.js` with your real stock.
