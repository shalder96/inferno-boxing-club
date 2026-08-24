# Inferno Boxing Club — MERN Website

A production-oriented MERN rebuild of the supplied Inferno Boxing Club website.

## Stack

- React + Vite
- React Router
- Express
- MongoDB + Mongoose
- CSS design system based on the supplied Claude website
- REST API for enquiry/lead capture
- Responsive, accessibility-conscious UI
- SEO metadata and JSON-LD
- WhatsApp, phone and Google Maps CTAs

## Project structure

```text
inferno-boxing-club-mern/
├── client/
│   ├── src/
│   │   ├── assets/images/
│   │   ├── components/
│   │   ├── config/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   └── styles/
│   └── package.json
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
├── .env.example
└── package.json
```

## Run locally

### 1. Install

```bash
npm install
npm run install:all
```

### 2. Configure server

Copy `.env.example` to `server/.env` and set your MongoDB connection string.

### 3. Start development

```bash
npm run dev
```

Client: http://localhost:5173  
API: http://localhost:5000

## Production notes

Before launch:

- Verify the business phone number and all public claims.
- Replace placeholder trainer bios.
- Confirm program availability and exact class structure.
- Add real coach portraits and any remaining gallery images.
- Configure MongoDB Atlas.
- Configure a production CORS origin.
- Add an email/WhatsApp notification workflow for new enquiries.
- Add Google Analytics/Search Console after consent and production domain setup.
- Generate a production sitemap and robots.txt.
- Verify structured data in Google's testing tools.
