# Mini Website Audit: Portfolio Page Kit

Audit subject: **Kingfisher Nest Hotel, Nairobi** (https://www.kingfishernest.com/)
Audit date: 6 Dec 2026

Use this file together with `audit-data.json`. The JSON holds all the content, and the prompts below build the page and write the text.

---

## 1. Page structure

1. **Header:** title, audit date, your name, one-line purpose
2. **Summary strip:** 4 key stat cards (LCP, CLS, TTFB, issues found)
3. **PageSpeed scores:** the four score circles (add once you have them)
4. **Scope and method:** pages reviewed, devices, tools used
5. **What's working:** one or two honest strengths
6. **Top 10 findings, ranked by impact:** each with rank, title, impact badge, category, what's wrong, why it matters, fix, screenshot and caption
7. **Priority roadmap:** Fix this week / Fix this month / Later
8. **Closing call to action:** contact button
9. **Disclaimer:** independent review, observations are opportunities, last reviewed date

---

## 2. JSON data structure

Top-level keys in `audit-data.json`:

| Key               | Purpose                                                               |
| ----------------- | --------------------------------------------------------------------- |
| `meta`            | Title, site URL, dates, auditor name, intro, disclaimer               |
| `stats`           | Summary stat cards (`label`, `value`, `note`, `status`)               |
| `pagespeedScores` | Performance, accessibility, best practices, SEO scores and screenshot |
| `scope`           | `pagesReviewed`, `devices`, `tools`                                   |
| `strengths`       | What's working (`title`, `detail`)                                    |
| `findings`        | The 10 ranked findings (see below)                                    |
| `roadmap`         | Labels for the three roadmap columns                                  |
| `closing`         | Call to action text and button                                        |

Each item in `findings`:

```json
{
  "rank": 1,
  "title": "Short finding title",
  "impact": "High | Medium | Low",
  "category": "Performance | SEO | UX | Content | Accessibility",
  "whatsWrong": "1-2 sentences",
  "whyItMatters": "1-2 sentences tied to bookings or visibility",
  "fix": "1-2 sentences",
  "evidenceImage": "images/01-mobile-speed.webp",
  "evidenceCaption": "What the screenshot shows and its date",
  "roadmap": "week | month | later"
}
```

Things to fill in before publishing:

- `meta.auditor` and `closing.buttonUrl`
- The four `pagespeedScores` values
- Screenshots in an `images/` folder, named by rank (for example `01-mobile-speed.webp`)
- Confirm each finding visually, since some were read from page source

---

## 3. Prompts

### Prompt 1: Build the page

```
Build a single responsive page for my portfolio titled "Mini Website Audit:
Kingfisher Nest Hotel, Nairobi". Use my portfolio's existing fonts and colors.

Load all content from a file called audit-data.json (I will attach it). Do not
hard-code the text. Sections, in order:

1. Header: meta.title, meta.auditDate, meta.auditor, meta.intro.
2. A row of stat cards from "stats". Color the card by status
   (poor = red, info = neutral).
3. PageSpeed scores: four circular score badges from "pagespeedScores".
   Hide this section if all values are null.
4. "Scope & method": pagesReviewed as a list, devices and tools as small tags.
5. "What's working": a callout built from "strengths".
6. "Top 10 findings": vertical list of cards ordered by rank. Each card shows
   the rank number, title, an impact badge (High = red, Medium = amber,
   Low = blue), a category tag, then labelled blocks "What's wrong",
   "Why it matters", "Recommended fix", and the evidence image with caption.
7. "Priority roadmap": three columns (week, month, later) using the
   "roadmap" labels, listing finding titles grouped by each finding's
   "roadmap" value.
8. Closing call to action from "closing".
9. Footer with meta.disclaimer and "Last reviewed" from meta.lastReviewed.

Requirements:
- Mobile-first and fast. Lazy-load images, set explicit width and height to
  avoid layout shift, and use WebP.
- Screenshots open in an accessible lightbox when clicked.
- Filter chips above the findings to filter by category and impact.
- Semantic HTML, proper heading order, descriptive alt text from
  evidenceCaption, visible focus states, sufficient color contrast.
- Respect light and dark mode.
```

### Prompt 2: Generate or revise the findings data

```
Create or update the "findings" array in my audit-data.json for
https://www.kingfishernest.com/. Each finding must have these fields: rank,
title, impact (High/Medium/Low), category (Performance/SEO/UX/Content/
Accessibility), whatsWrong, whyItMatters, fix, evidenceImage,
evidenceCaption, roadmap (week/month/later).

Rules:
- Rank strictly by impact on bookings and visibility.
- Plain language, constructive tone, no blaming the business.
- Each text field is 1-2 sentences, maximum 30 words.
- Use only the facts I provide below. If something is unverified, write
  "Needs confirmation" instead of guessing.

My findings and evidence:
[paste your notes, tool scores and observations here]
```

### Prompt 3: Write up a single finding

```
Write up this finding in three short parts for my website audit page.

Finding: [e.g. Room cards "Check Details" link to # and go nowhere]
Evidence: [paste your note, tool score or screenshot description]

Output:
- What's wrong (max 25 words)
- Why it matters (tie it to bookings or visibility, max 25 words)
- Recommended fix (max 25 words)

Tone: professional, constructive, specific. No jargon.
```

### Prompt 4: Executive summary

```
Using the 10 findings below, write a 3-sentence summary for the top of my
audit page: the biggest risk, the quickest win, and the overall opportunity.
Keep it under 70 words, avoid jargon and don't blame the business.

Findings:
[paste the findings array or titles here]
```

### Prompt 5: Add PageSpeed details

```
Here are the PageSpeed Insights mobile results for kingfishernest.com:
Scores: Performance [x], Accessibility [x], Best Practices [x], SEO [x].
Opportunities and diagnostics: [paste the list].

Update findings 1 (mobile speed) and 5 (images) in my audit-data.json with
exact numbers, the Largest Contentful Paint element, and the specific
files or issues causing the slowdown. Keep the same JSON fields and tone.
```

### Prompt 6: Roadmap and effort check

```
Review my findings and confirm the "roadmap" value for each:
- week: quick wins that take under a day and are highly visible
- month: needs content or design work
- later: polish and long-term improvements

Return the updated JSON for only the "roadmap" fields, plus a one-line reason
for any you change.
```

### Prompt 7: Accessibility and quality check of my own page

```
Review the audit page you built for: layout shift, image sizes, missing alt
text, heading order, color contrast, keyboard navigation of the lightbox,
and mobile layout at 375px width. List any problems and fix them. My own
audit page must pass the same checks I am recommending to the hotel.
```

---

## 4. Tips

- Compress screenshots to WebP before adding them.
- Add the date to every screenshot, since the site may change.
- Keep the tone constructive. The owner may read this.
- Consider contacting the hotel after publishing. It can lead to real work.
