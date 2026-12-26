# MockMate AI — Mobile-first interview practice PWA

A lightweight React + Vite PWA that turns a job description into a structured mock-interview prompt and opens ChatGPT for the interview.

## Features

- Mobile-first responsive interface
- Job title, company and job description inputs
- Experience, difficulty, question-count and interview-format settings
- Dynamic prompt generation with one-question-at-a-time interviewer instructions
- Copy prompt and open ChatGPT actions
- Local interview history (stored in browser localStorage)
- Installable PWA with an offline app shell
- GitHub Actions deployment to GitHub Pages

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository named `mockmate-ai` (or choose another name).
2. Update `base` in `vite.config.js` if your repository name is different. The GitHub Actions workflow sets `GITHUB_PAGES=true`, and the configured base path is currently `/mockmate-ai/`.
3. Push this project to the `main` branch:

   ```bash
   git init
   git add .
   git commit -m "Initial MockMate AI PWA"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/mockmate-ai.git
   git push -u origin main
   ```

4. In GitHub, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**.
5. Open the **Actions** tab and wait for the deployment workflow to finish.
6. Visit `https://YOUR_USERNAME.github.io/mockmate-ai/`.

### Using a different repository name

Edit the `base` value in `vite.config.js`:

```js
base: process.env.GITHUB_PAGES === 'true' ? '/YOUR_REPOSITORY_NAME/' : '/'
```

The workflow deploys the generated `dist` folder.

## How the ChatGPT handoff works

This is a static PWA, so it does not control the ChatGPT website or automatically send messages to it. Generate the prompt, choose **Copy prompt**, open ChatGPT, paste the prompt into a new chat and send it. No OpenAI API key is required.

## Privacy

Job descriptions and interview history are stored in the browser's localStorage. They are not sent to a MockMate backend. When you paste a prompt into ChatGPT, the content is then subject to your ChatGPT account and OpenAI privacy settings. Avoid pasting confidential or sensitive job information unless you are comfortable sharing it with ChatGPT.
