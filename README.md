# CountryPeek

CountryPeek is a React application for searching, filtering, and saving countries using the RestCountries API. It includes a responsive UI, dark/light theme, country details, and a persistent favourites list.

## Live Demo

https://YOUR-USERNAME.github.io/country-peek

## Features

- Search countries by name with live results and debounce
- Filter by region and sort by name or population
- Country detail page with language, currency, and border data
- Dark/light theme toggle
- Save favourites with localStorage persistence
- Responsive mobile layout and keyboard-friendly interactions

## Tech Stack

- React
- Vite
- React Router v7
- CSS custom properties
- RestCountries API

## Run Locally

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Open the app in the browser

```bash
http://localhost:5173
```

## Deployment

This project can be deployed with GitHub Pages using the included `predeploy` and `deploy` scripts:

```bash
npm run deploy
```

Make sure the repo uses the `/country-peek/` base path in `vite.config.js`.

## Accessibility and Edge Cases

- Accessible buttons and forms with `aria-label`
- Keyboard navigation support for all interactive controls
- Handles missing country data and invalid country codes
- Prevents search fetches for blank or whitespace-only queries
