// helpdesk-ai-assistant/server.js
// A small IT-helpdesk ticket triage assistant powered by the Claude API.
// Personal portfolio rebuild — uses synthetic sample tickets only.

require("dotenv").config();
const express = require("express");
const Anthropic = require("@anthropic-ai/sdk");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(express.json());
// Serve the single-page front end
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "index.html")));

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY, // set this in your environment, never commit it
});

const sampleTickets = JSON.parse(
  fs.readFileSync(path.join(__dirname, "sample-tickets.json"), "utf-8")
);

// Return the synthetic sample ticket queue
app.get("/api/tickets", (req, res) => {
  res.json(sampleTickets);
});

// Triage a ticket: classify category/priority and draft a first-response reply
app.post("/api/triage", async (req, res) => {
  const { ticketText } = req.body;
  if (!ticketText) {
    return res.status(400).json({ error: "ticketText is required" });
  }

  try {
    const message = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 500,
      system:
        "You are an IT helpdesk triage assistant. Given a raw ticket description, respond ONLY with JSON: " +
        '{"category": one of ["Hardware","Software","Network","Account/Access","Other"], ' +
        '"priority": one of ["Low","Medium","High","Urgent"], ' +
        '"suggested_owner": a short team name, ' +
        '"draft_reply": a 2-3 sentence first-response message to the employee}. No prose outside the JSON.',
      messages: [{ role: "user", content: ticketText }],
    });

    const textBlock = message.content.find((c) => c.type === "text");
    const cleaned = textBlock.text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);
    res.json(parsed);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Triage failed", detail: err.message });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Helpdesk AI assistant running on port ${PORT}`));
