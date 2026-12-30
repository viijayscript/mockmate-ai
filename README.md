# ViijayScript InterviewPrep AI — Mobile-first interview practice PWA

A lightweight React + Vite PWA that turns a job description into a structured mock-interview prompt and opens ChatGPT/Copilot for the interview.

## Features

- Mobile-first responsive interface
- Job title, company and job description inputs
- Experience, difficulty, question-count and interview-format settings
- Dynamic prompt generation with one-question-at-a-time interviewer instructions
- Copy prompt and open ChatGPT/Copilot actions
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

## How the ChatGPT/Copilot handoff works

This is a static PWA, so it does not control the ChatGPT/Copilot website or automatically send messages to it. Generate the prompt, choose **Copy prompt**, open ChatGPT/Copilot, paste the prompt into a new chat and send it. No OpenAI API key is required.

## Privacy

Job descriptions and interview history are stored in the browser's localStorage. They are not sent to a MockMate backend. When you paste a prompt into ChatGPT/Copilot, the content is then subject to your ChatGPT/Copilot account and OpenAI privacy settings. Avoid pasting confidential or sensitive job information unless you are comfortable sharing it with ChatGPT/Copilot.
