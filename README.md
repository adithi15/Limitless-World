# Limitless World – Travel Landing Page

A responsive landing page for **Limitless World Holidays**, built with **React + Vite**.

## Features
- Sticky header with mega dropdown menu (mobile hamburger included)
- Hero section with key stats
- Top Tour Packages & Popular Tours cards
- Enquiry form + auto-opening "Customize your Tour" popup
- Footer with contact info and social links, floating share bar

## Getting Started
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in /dist
```

## Customize
All content lives in **`src/data.js`**:
- **Brand details** – address, phone, email, social links
- **Packages** – titles, durations, prices
- **Images** – put photos in `public/images/`, then set `image: '/images/your-photo.jpg'`
  (empty images show a grey placeholder)

Theme colours are defined at the top of **`src/index.css`** (`:root`).

## Project Structure
```
public/images/     logo & photos
src/components/    page sections (Header, Hero, Footer, ...)
src/data.js        all text, prices & image paths
src/index.css      styles & theme colours
```
# Limitless-World
