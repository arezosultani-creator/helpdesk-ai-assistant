# AI IT Helpdesk Triage Assistant (Demo)

A small full-stack app that uses the Claude API to triage IT support tickets —
classifying category and priority, assigning a suggested owning team, and
drafting a first-response reply.

> Personal portfolio rebuild, inspired by internship work automating IT ticket
> intake. Built independently from scratch with synthetic sample data — no
> employer code or data included.

## Tech stack
Node.js, Express, Anthropic Claude API, vanilla JS frontend

## Run it locally
```bash
npm install
export ANTHROPIC_API_KEY=your_key_here
npm start
# open http://localhost:3000
```

## Deploy it for free (so you get a live demo link)
1. Push this folder to a new GitHub repo (see commands below).
2. Go to https://render.com → New → Web Service → connect your GitHub repo.
3. Build command: `npm install`  |  Start command: `npm start`
4. Add an environment variable `ANTHROPIC_API_KEY` in Render's dashboard.
5. Deploy — Render gives you a public URL like `https://your-app.onrender.com`.
   That's your "Live Demo" link.

## Push to your own GitHub
```bash
cd helpdesk-ai-assistant
git init
git add .
git commit -m "Initial commit: AI helpdesk triage demo"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/helpdesk-ai-assistant.git
git push -u origin main
```
