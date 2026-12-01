# Jiya — A Midnight Birthday Experience 🖤

A responsive, dark, mysterious, playful birthday surprise built with React + Vite.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a **public** GitHub repository named `jiya-birthday-surprise`.
2. Keep the `base` value in `vite.config.js` as `/jiya-birthday-surprise/` (change it if your repository has a different name).
3. Push this project to the repository.
4. In GitHub, open **Settings → Pages**.
5. Under **Build and deployment**, select **GitHub Actions**.
6. Add `.github/workflows/deploy.yml` (provided in this project).
7. Push to `main`. Wait for the Actions workflow to finish.
8. Your site will be available at `https://YOUR_USERNAME.github.io/jiya-birthday-surprise/`.

## Customize

Edit `src/data/birthdayConfig.js` to change Jiya's messages, quiz questions, card descriptions, and final note.

## Notes

- The music toggle is a visual placeholder; no audio is bundled. Add a royalty-free audio file and connect it to an audio element if desired.
- Visuals are CSS-generated, so no personal photos are needed.
- This project does not use a backend or collect visitor data.
