# Databricks Certified Data Engineer Associate — Mock Exam (TR / EN)

Static study site for the **Databricks Certified Data Engineer Associate** exam (exam version live May 4, 2026; exam guide updated Aug 6, 2026).

- **Mock exam** — 45 questions, 90-minute timer, official section weights, flag & navigator, keyboard shortcuts, resume after refresh
- **Results** — score, pass/fail vs 70% target, per-section breakdown, full review with explanations and docs links
- **Practice** — by section, unseen only, my mistakes, or smart (weighted to weak areas); instant feedback
- **My mistakes** — every wrong answer is tracked until you get it right twice in a row
- **Cheat sheet + 10-day plan** — one page per exam section
- **Türkçe / English** toggle for UI and all questions

All questions are original, written against the objectives in the official exam guide. They are not actual exam questions. Progress is stored in the browser (localStorage).

| Section | Weight | Exam Qs |
|---|---|---|
| 1. Databricks Intelligence Platform | 6% | 3 |
| 2. Data Ingestion and Loading | 21% | 9 |
| 3. Data Transformation and Modeling | 22% | 10 |
| 4. Working with Lakeflow Jobs | 16% | 7 |
| 5. Implementing CI/CD | 10% | 5 |
| 6. Troubleshooting, Monitoring, and Optimization | 10% | 4 |
| 7. Governance and Security | 15% | 7 |

## Run locally
Open `index.html` in a browser (no build step), or `npx serve .`

## Validate the question bank
```
node tests/validate.js
```

## Add questions
Append objects to `questions/sN.js` — schema documented at the top of any section file's first item (`id`, `section`, `topic`, `difficulty`, `q`, `code?`, `options`, `answer`, `explanation`, `ref`; every text field has `en` and `tr`).
