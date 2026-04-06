--

# SIMPLE BUILD PROMPT — Cyberbullying Detection MVP (Next.js)

Build a **clean, good-looking MVP web app** using:

* **Next.js (App Router) + TypeScript**
* **Tailwind CSS + shadcn/ui**
* Deployable on **Vercel**
* Use **Gemini API (server-side only)**

---

## CORE IDEA

User uploads:

* **chat screenshots (images)** OR
* **chat text / .txt export**

App:

1. extracts text (basic OCR or fallback)
2. sends it to Gemini
3. returns:

   * risk level (low / medium / high)
   * severity score (0–100)
   * short explanation
   * key flagged messages
   * simple suggestions (what to do next)

---

## PAGES

### `/` (Landing)

* Clean hero
* Title: **SafeSpeak AI**
* Tagline: “Detect cyberbullying and get guidance”
* Button: **Analyze Chat**
* Minimal sections: how it works + privacy note

---

### `/analyze`

UI with 2 tabs:

#### 1. Upload Images

* drag & drop
* multiple images
* preview

#### 2. Paste / Upload Text

* textarea OR `.txt` upload

- optional dropdown:

* “Who are you?” → victim / sender / unsure

Submit button → calls API

---

### `/results`

Display nicely using cards:

* **Risk Level**
* **Severity Score (progress bar)**
* **Short Summary**
* **Flagged Messages (quotes + reason)**
* **Suggestions (bulleted list)**

Optional:

* simple “Suggested reply” section

---

## API

### `/api/analyze`

Input:

* extracted text
* optional metadata

Call **Gemini API**

Return structured JSON like:

```json
{
  "risk": "low | medium | high",
  "score": 0,
  "summary": "",
  "flags": [
    { "text": "", "reason": "" }
  ],
  "suggestions": []
}
```

---

## GEMINI PROMPT (IMPORTANT)

Tell Gemini:

* detect cyberbullying patterns:

  * insults
  * threats
  * harassment
  * humiliation
* distinguish joke vs real harm
* identify if user is:

  * likely victim
  * or possibly aggressive

Rules:

* no extreme claims
* no legal conclusions
* return **ONLY JSON**

---

## OCR / TEXT

* Use simple OCR (Tesseract or placeholder function)
* If OCR fails → allow manual text input
* Keep it basic for MVP

---

## UI REQUIREMENTS

* modern, minimal, clean
* centered layout
* rounded cards
* soft shadows
* responsive
* loading state:

  * “Analyzing chat…”

Use:

* cards
* badges
* progress bar

---

## FILE STRUCTURE (simple)

```
/app
  page.tsx
  /analyze/page.tsx
  /results/page.tsx
  /api/analyze/route.ts

/components
  UploadBox.tsx
  ResultCard.tsx

/lib
  gemini.ts
  ocr.ts
```

---

## RULES

* do NOT expose API key on frontend
* use env:
  `GEMINI_API_KEY=`
* no database needed
* keep everything simple and working

---

## GOAL

Working flow:

**Upload → Extract → Analyze → Show Results**

Focus on:

* clean UI
* smooth UX
* working AI output

Avoid overengineering.

---

