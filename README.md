# AI IT Helpdesk Triage Assistant (Demo)

A small web app that uses the Claude API to triage IT support tickets. Paste a ticket and it suggests a category, a priority, a team to own it, and a short first reply to the employee.

> **Personal rebuild, not employer code.** I built this on my own with synthetic sample tickets, after an internship where I automated IT ticket handling. It is not the code I wrote at AbbVie and contains no company data. The internship work used Python and React.js; this demo uses Node.js and plain JavaScript. See the [case study](https://github.com/arezosultani-creator/internship-case-studies/blob/main/abbvie.md) for the real project.

## Features

- Sample ticket queue loaded from `sample-tickets.json` (made-up tickets)
- `POST /api/triage` sends the ticket to the Claude API and returns JSON: category, priority, suggested owner, draft reply
- Error handling for a missing ticket or a failed API call

## Tech

Node.js, Express, Anthropic Claude API, HTML/JavaScript

## Run it

You need Node.js 18+ and your own Anthropic API key.

```bash
git clone https://github.com/arezosultani-creator/helpdesk-ai-assistant.git
cd helpdesk-ai-assistant
npm install
export ANTHROPIC_API_KEY=your_key_here   # never commit your key
npm start
```

Then open http://localhost:3000.

## Limitations

- Demo only: no login, no database, and no connection to a real ticket system.
- The quality of the triage depends on the AI model's answer, so a person should check it.
