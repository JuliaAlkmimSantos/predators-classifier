# Frontend

Next.js app deployed on Vercel at https://predators-classifier-frontend.vercel.app.

- `app/page.tsx` assembles the page: hero, model architecture, the upload demo, the model audit, the species cards.
- `app/api/classify/route.ts` receives the uploaded image and calls the Hugging Face Space
  `jalkmim/predator_classifier` (endpoint `/predict_fn`) with `@gradio/client`, so the browser never
  talks to the Space directly.
- `components/model-audit.tsx` shows the confusion matrix and the LIME images from `public/audit/`
  (copies of the repository's `figures/`).

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

The first request after the Space has been idle for 48 h takes about 1.5 to 2 minutes while it wakes
up; later requests take a few seconds. The UI was scaffolded with v0 and shadcn/ui.
