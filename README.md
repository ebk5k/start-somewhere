# Start Somewhere

Cinematic travel catalog website — full-viewport scroll-snap sections with dual-video seamless background loops and a geo-personalized greeting via Edge Function.

## Tech

- React + Vite + Tailwind CSS + Framer Motion
- Dual-video crossfade player (no hard cuts on loop)
- EdgeOne Pages Edge Function for `/api/greeting`

## Local development

```bash
npm install
npm run dev
```

Open http://localhost:5173

The greeting will fall back to “— Begin anywhere. Start now.” when the Edge Function is not available.

To test the Edge Function locally (EdgeOne):

```bash
# in a second terminal
npx skills add edgeone-pages/edgeone-pages-skills
edgeone pages dev
```

## Build

```bash
npm run build
```

## Deploy to EdgeOne Pages

Follow the EdgeOne Pages deploy skill. The `functions/api/greeting.js` will be mapped to `GET /api/greeting`.

## Videos

All five videos are already hosted on the public CDN:

- landing, indonesia, france, iceland, egypt

No local video files are required.
