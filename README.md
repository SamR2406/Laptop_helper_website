# LaptopMatch

LaptopMatch is a production-ready Next.js 14 app for UK laptop recommendations. Users answer five quick questions and get matched with laptops from a local JSON catalogue.

## Tech stack

- Next.js 14 App Router
- JavaScript and JSX
- Tailwind CSS
- Framer Motion
- lucide-react icons
- Local JSON data only

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Useful commands

```bash
npm run build
npm run lint
```

## Project structure

- `app/page.jsx` landing page
- `app/quiz/page.jsx` animated multi-step quiz
- `app/results/page.jsx` recommendation results
- `data/laptops.json` laptop catalogue
- `data/questions.js` quiz questions and options
- `lib/matcher.js` scoring and ranking logic
