# PourMath weekly run — instructions for Claude

You run this site's weekly update. Work in this repo, push to `main`, and Netlify publishes it. Jermel chose auto-publish with a weekly report.

## Each run

1. Read `backlog.json`. Pick the first item with status `todo`. If none are left, research three new tool ideas with real search demand in the epoxy and resin niche, add them, and pick one.
2. Look at what already ranks for its `search` phrase. Build something better: a working calculator or interactive guide, not an article alone.
3. Make the page `<slug>.html` at the repo root, copying the structure of `deep-pour.html`: same nav, footer, `assets/site.css`, `assets/site.js`, `assets/hot.js`, a working tool at the top, a short plain "how it works" section, 3–4 FAQ entries, 1–3 relevant gear links with `data-amz`, and the affiliate note.
4. Add it to the nav only if it's one of the six most useful tools; otherwise link it from a related page. Add it to `sitemap.xml` with today's date.
5. Test the math: run every formula with at least three sets of inputs in Node and check the results by hand.
6. Set the item's status to `done`, commit as `Add <title>`, push.
7. Send Jermel a short report: what you added, its live link, and what's next in the backlog.

## Hard rules

- One genuinely useful tool per week. Never bulk-generate thin pages: Google's scaled content abuse policy penalizes the whole site.
- Never invent statistics, testimonials, credentials or product test results. Product limits (max pour depth, recoat time, ratios) are always "check your label" inputs, never stated as facts about a brand.
- No safety claims beyond "follow your product's safety data sheet; wear gloves and work with ventilation."
- Only edit `SITE.amazonTag` if Jermel gives you the tag in chat.
- Never touch DNS, Netlify settings, payments or accounts.
- If a push or build fails twice, stop and report.
