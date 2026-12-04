# Plan — ABOVE THE MEAN T-shirt

**IS117-005 Review 2 · Original planning work November 14, 2026 · Revised Canvas deadline November 30, 2026, 11:30 a.m. ET**

**Status (Nov 16):** Plan and SQLite implementation merged into main via PR #8. The student reported “code works” on Nov 14, but did not supply a test log or confirm save → restart → reopen. Therefore, runtime persistence verification remains unconfirmed. On Nov 16, Shakti2008 reviewed issue #7. Decision: accept the inconsistent-checkout-copy finding and update `public/index.html` (commit `6c998f02ce46b6d3dc2ba6782748ef83b2e1003f`). The requested restart-persistence evidence and reviewer retry remain pending. GitHub Pages does not host the SQLite backend.

## Audience, problem, goal

Primary audience (hypothesis from [RESEARCH.md](RESEARCH.md)): an everyday streetwear wearer who wants an elevated ordinary white tee without an over-the-top look. Secondary check: a plain-tee comparer who needs clear sizes and an honest explanation of the demo. Neither persona is validated through interviews. The goal is to let a visitor evaluate one white tee, choose a size, and complete a **simulated** checkout without suggesting a real purchase.

## Two concise page approaches

| Approach                                                                                   | Benefits                                              | Risks                                               | Decision                                                               |
| ------------------------------------------------------------------------------------------ | ----------------------------------------------------- | --------------------------------------------------- | ---------------------------------------------------------------------- |
| A — Basics-first product page: clear tee image, sizes, bag and checkout                    | Simple comparison, quick action, lower cognitive load | Can look generic                                    | **Choose as the structural flow**                                      |
| B — Identity-first editorial landing page: large slogan, expressive typography and imagery | Memorable and consistent with streetwear              | Can bury size/checkout details and feel 'too extra' | Borrow the expressive headline/wordmark, not the navigation complexity |

**Decision:** Keep the existing postmodernist-inspired ABOVE THE MEAN styling, blue and neutral palette, bold type, serif accent and original A-arrow wordmark. Preserve the straightforward single-product shopping path. This follows the existing SPEC and Research decision, not a new user-study result.

**Brand promise:** “Everyday streetwear with a step-up point of view, without the hard sell.” Brand character: Everyman. Voice: outgoing, striking, meaningful. Slogan: “EVERYWO/MAN'S ATM”.

## User stories, essential features, and observable acceptance checks

| ID  | User story                                                                                                                      | Essential feature                                                | Observable check / acceptance criterion                                                                                                                              |
| --- | ------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| US1 | As an everyday streetwear visitor, I want to understand the product and brand quickly so I can decide whether it fits my style. | One white tee, visible brand promise, honest product information | Open the page at desktop and narrow/mobile width; tee, promise and primary action remain visible and readable without overlapping text.                              |
| US2 | As a shopper, I want to select a size so I can see what would go in my demo bag.                                                | Labeled size selector and add-to-demo-bag action                 | Select a size, add item; bag displays exactly that size and quantity; missing size produces a clear message instead of silently adding.                              |
| US3 | As a cautious visitor, I want to understand the simulation before proceeding so I do not mistake it for a real order.           | Persistent “demo only; no payment or shipment” disclosure        | Disclosure is visible before checkout and on confirmation; no payment credentials are requested or charged.                                                          |
| US4 | As a demo shopper, I want to submit a simulated checkout so I can receive an understandable confirmation.                       | Checkout form, server-side validation, confirmation ID           | Valid demo input creates one record and returns a confirmation ID; invalid/empty required fields show errors without saving a record. Do not collect real card data. |
| US5 | As a returning demo visitor, I want the simulated order to survive reopening so I can verify it was saved.                      | Working server-side SQLite database and order retrieval          | Run server, save demo order, stop/restart server, reopen confirmation via ID: matching size, quantity and demo status load from SQLite, not browser storage.         |

## Feature boundaries and implementation plan

**Existing baseline:** The repository README documents a branded storefront, size selector and temporary demo bag. It explicitly states no checkout, payments, accounts or persistence. Existing automated tests mentioned in prior records are not evidence that SQLite works.

**Implemented local development slice (not yet runtime-verified):** Keep existing frontend and brand tokens. Add a small server-side SQLite layer (use the course-supported starter as a reference, adapting its routes and schema to this project). Proposed schema: `demo_orders(id TEXT PRIMARY KEY, size TEXT NOT NULL, quantity INTEGER NOT NULL CHECK(quantity > 0), status TEXT NOT NULL DEFAULT 'SIMULATED', created_at TEXT NOT NULL)`. Add a POST endpoint for creating demo orders and GET endpoint for retrieving by confirmation ID. Validate size against the actual displayed options; use parameterized queries. Use a durable local database file outside ephemeral browser storage; do not commit customer data or database secrets. Add a demo-only confirmation screen, no card fields, no payment provider, no shipping promise.

**SQLite acceptance test (automated test written; execution pending):** (1) start app and backend, (2) select size and quantity, (3) submit simulated checkout, (4) record confirmation ID, (5) restart the backend and reopen the confirmation, (6) verify same row in SQLite and browser, (7) test invalid size and missing fields, (8) document actual commands/results/screenshots. A GitHub Pages static deployment by itself cannot run the SQLite server; a runnable local/server environment must be documented separately. No persistence test is marked passed yet.

## Honest persuasion

1. **Reciprocity:** offer “Three ways to wear the white tee with clothes you already own” freely, without signup or misleading product claims. Check that the tips are visible without submitting personal information.
2. **Unity:** use “Everyday style has room for every point of view.” Check the wording invites belonging without falsely claiming existing members, testimonials or sales.

Avoid fake scarcity, fabricated reviews, unverified material/fit claims and fake social proof.

## Review, decisions and evidence

- **Plan issue:** [#7](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/7).
- **Review request for classmate:** “Please explain US5 in your own words, tell me how you would check run → save → reopen, and ask one useful question about the flow or demo disclosure. Please comment on issue #7.”
- **Feedback received:** Pending — no classmate question or retry recorded.
- **Decision on feedback:** Pending — choose implement/investigate/defer/decline only after actual feedback.
- **Change link and verification:** Link documentation commit/PR when created; code and SQLite verification are pending.
- **Reviewer retry/resolution:** Pending; keep issue open until reviewed and checked.
- **AI disclosure:** AI assisted in drafting and structuring this plan from existing project research. The student must verify statements, run the implementation and checks, and explain decisions. Do not report proposed checks as observed outcomes.

## Next steps

1. Review this plan and request a classmate comment on issue #7.
2. Implement SQLite-backed simulated checkout and capture real run/save/reopen results.
3. Record feedback, decision, linked change, verification, and reviewer retry; do not close unfinished work.
4. Update Canvas with the record, repository, deployed link if verified, issue and short change note.

**References:** [RESEARCH.md](RESEARCH.md) · [SPEC.md](SPEC.md) · [LEARNING.md](LEARNING.md) · [course SQLite starter](https://kaw393939.github.io/is117-demo-days/examples/submissions/run-examples.html).

## Peer review response — November 16, 2026

Reviewer: Shakti2008, [issue #7 feedback](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/7#issuecomment-6922134700).

- **Feedback:** The bag text and footer incorrectly said there is no checkout, although the page now provides simulated checkout.
- **Decision and change:** Accept. Updated `public/index.html` to say simulated checkout is available through the local server only, with no payment or shipment. [Linked commit](https://github.com/davidjimen2008-spec/is117-brand-studio/commit/6c998f02ce46b6d3dc2ba6782748ef83b2e1003f).
- **Verification still needed:** Inspect the revised page and run the save → restart → reopen SQLite order test, plus empty bag/invalid input tests. Automated CI must pass before claiming test success.
- **Reviewer retry:** Request Shakti2008 to recheck the revised wording and test evidence; leave issue open until confirmed.

## November 23 update — GitHub Pages browser storage and React concept

**New course requirement and technology decision.** GitHub Pages is a static host. The public prototype therefore uses JavaScript `localStorage` (key `above-the-mean-demo-order-v1`) for a fictional, single most-recent demo confirmation. It saves a generated demo confirmation ID, selected size (S/M/L/XL), quantity, status `SIMULATED`, and creation timestamp. It collects **no name, address, email, or payment information**. This local-storage record stays in the same browser on the same site across reloads; it is not transmitted to a payment processor and is not a real order. Browser clearing/private browsing or blocked storage may erase/prevent it. The demo bag itself is temporary and may reset; the saved **confirmation** remains. The existing Node + SQLite flow is a separate local-only demonstration, not a GitHub Pages service.

**Additional check US5-Pages — planned until tested on published URL:** (1) Open deployed Pages storefront. (2) Select M, add one T-shirt, choose **Place demo order (no charge)**. (3) Record the displayed confirmation ID, size M, quantity 1 and `SIMULATED` status. (4) Reload the **same tab/browser**, or close and reopen the site in that browser. (5) Confirm the **same** ID, M, 1 and status are rendered from `localStorage`. (6) Try without choosing a size; confirm an error. (7) Clear site storage and confirm the previous order is no longer displayed. Record the actual browser/date/screenshots and any failure before marking this passed.

**Two ways to shop the same white tee:** A. Basics-first: choose S/M/L/XL, add to a demo bag, then create a browser-saved simulated order. B. Editorial-first: read a bold streetwear identity/lookbook and then find the same shirt and demo checkout. **Choose A for navigation; borrow B's bold wordmark and headline**, consistent with existing research, style guide and the Everyman audience.

**React documentary connection — concept to explain after watching:** In React, _state_ represents data that changes when someone interacts with a page. Our site illustrates the same concept without claiming to use React: size selection and the demo bag change while shopping, and the order-confirmation view reads a saved value after reload. Ordinary JavaScript changes the DOM here; `localStorage` preserves the saved confirmation while transient bag state may reset. The student must personally watch the required documentary and confirm this accurately reflects an idea from it; this text is not a claim that the video has been viewed.

**Change and evidence:** Updated `public/shop.js` for a static GitHub Pages browser-saved simulated order, preserving local SQLite server checkout. The previous misleading "no order" disclaimer was corrected to **no real order**. Peer issue [#7](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/7): Shakti2008 reviewed the plan and confirmed the earlier copy fix; his suggested evidence for runtime SQLite persistence and the new Pages reload test still require actual tests. Await any additional reviewer retry. AI helped draft the plan and browser-storage change; student inspection and tests are required.

### React documentary concept — state

One important concept in React is state, which allows a website to keep track of information that changes when users interact with it. This concept relates to my ABOVE THE MEAN T-shirt website because customers can select a shirt size, change the quantity, and add items to their shopping bag. The website needs to track these selections and update what the customer sees. Although my project uses regular JavaScript instead of React, the idea of managing changing information is similar. My project also uses browser storage to preserve simulated order information after reloading the page.

### Manual website verification — November 23, 2026

The project owner reported testing the website and confirmed that the demo checkout and reload behavior work. This is a user-reported manual check, not an independently reproduced automated browser test. The confirmation ID and screenshot were not provided, so those details are not claimed. Final peer confirmation remains pending.

## December 4, 2026 — Updated November 30 Plan checkpoint

**Scope:** This checkpoint plans the shopping experience. Existing completed work, student-reported checks and peer-review history are preserved above. No new independent browser or server test is claimed in this update.

### One shopper, two journeys, and tools

**Shopper hypothesis:** A student or everyday streetwear buyer who wants one understated white tee and needs clear sizes, demo price and a transparent checkout explanation. This remains a hypothesis, not user interview evidence.

- **A — Basics-first:** land on the actual white-tee information and reference photo; see fictional $28 USD demo price; select S/M/L/XL; add to the demo bag; place a simulated no-charge order; reload to find the same confirmation. This is the selected shopper path.
- **B — Identity-first:** begin with the ABOVE THE MEAN wordmark, bold Everyman identity, styling story and hero image; scroll or follow a direct link to the _same_ white tee, size selection, demo bag, and simulated checkout. This is an alternative planned layout, not a claim that two independently deployed shopping layouts currently exist.

**Decision:** A keeps the shopping actions easy to find, while using B's expressive typography, blue/neutral identity and wordmark. This fits the brand's promise of everyday streetwear with a step-up point of view, without a hard sell. The existing research contrasts Uniqlo's straightforward utility with Stüssy's identity cues and Essentials-style minimalism; these are research observations, not product endorsements.

**Tools chosen:** GitHub Pages hosts the static public demonstration. HTML/CSS present the product and visual brand; plain JavaScript manages size, bag, demo order and on-page messages; browser `localStorage` restores the most recent simulated confirmation after reload. The repository also includes a separate Node/SQLite local server demonstration. SQLite is **not** available as a GitHub Pages backend, so the public Pages acceptance check must use localStorage. React is not required: using state as a concept does not mean the site uses React.

### Five user stories and precise Pages checks

| Story                     | Shopper reason                                                                                                         | Observable check on the published static site                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| US1 — Identify the tee    | As an everyday shopper, I want a clear picture, size choices and demo price so I can decide whether to try it.         | At desktop 1440×900 and phone 375×812, locate the white tee, fictional $28 price and product controls without overlap or horizontal scrolling.                                                                                                                                                                                                                                                      |
| US2 — Choose size and bag | As a shopper, I want to pick a size and add it to my demo bag so I can review it before checkout.                      | Click size M, add twice, confirm bag shows M and quantity 2. Try adding without size after fresh load and verify a visible error.                                                                                                                                                                                                                                                                   |
| US3 — Understand honesty  | As a cautious visitor, I want to know the order is fictional so I do not mistake the demo for a real transaction.      | Confirm price is labeled fictional and checkout says no charge/shipment; confirm no personal or payment fields are requested.                                                                                                                                                                                                                                                                       |
| US4 — Demo confirmation   | As a demo shopper, I want a confirmation reference and total so I can understand my simulated order.                   | Plan to display a unique fictional reference, size, quantity, status and total at $28 per shirt (M×2 = $56), all marked simulated. **Gap identified:** current `public/shop.js` displays the reference, size, quantity and status, but not a dollar total; the total display must be implemented before marking this story passed.                                                                  |
| US5 — Reload same order   | As a returning demo visitor, I want the same reference and total after reloading so I can verify the browser saved it. | On Pages create M×2 at fictional $28 each; record reference and $56 total; reload the same site in the same browser and compare both. Current code persists reference, size and quantity in `above-the-mean-demo-order-v1`; total can be derived from stored quantity and current demo price, but total **is not currently displayed**. Run and document this check after adding the total display. |

**Important implementation note:** `localStorage` keeps the most recent fictional demo order on that device/browser, not a server account. It may be unavailable in private mode or cleared by the visitor. It must never hold real card numbers, names, addresses, emails, or shipping details. If storage is blocked, show a clear nonpersistent message. The demo bag is transient; the latest confirmation is what survives reload.

### Honest persuasion, explained and checked

1. **Reciprocity:** Give three free white-tee styling ideas, without requesting an email, signup or purchase. In `public/index.html`, this is the expandable "Three free ways to style a white tee" section. Check the ideas open by keyboard and without submitting any information.
2. **Unity:** Use inclusive wording, "Everyday style has room for every point of view," rather than fake reviews or claims of a large existing community. Check the text is visible and makes no invented popularity claim.

### Accessibility, privacy, measurement, and AI decision log

- **Keyboard plan:** Tab from the skip link through navigation, size radios, add-to-bag, checkout and clear bag. Use arrow keys within radio options; Enter/Space activates appropriate controls. Verify visible focus and clear validation messages.
- **Phone plan:** In browser developer tools emulate 375×812, read all labels, use the size selector, open the styling tips and complete a demo order. Check for horizontal overflow, clipped controls and impossible tap targets.
- **Privacy:** Store only fictional ID, S/M/L/XL size, quantity, SIMULATED status, and timestamp. Do not collect actual shipping or payment data. Explain browser storage limitations openly.
- **Measurement:** Time how many seconds an uncoached visitor takes from page opening to selecting a size and finding the demo checkout; use a stopwatch or a simple recorded table. Compare A and B on the same tasks and record errors, not just speed. This is a measurement plan, not gathered user-study data.
- **AI-assisted decision review:** (1) Keep basics-first navigation because it exposes the actual shopping controls. (2) Reuse plain JS plus localStorage on Pages because a static host cannot run SQLite; preserve SQLite for local evidence only. (3) Add a visible fictional demo total and preserve it across reload for the revised checkpoint. These are AI-proposed and source-checked decisions for the student to read, revise and explain before claiming personal approval.
- **React connection:** State represents information that changes as a visitor selects size or updates the bag. This site uses plain JS instead of React, and `localStorage` persists the simulated confirmation. Student's documentary explanation already appears above.

### Peer feedback, action, and remaining verification

[Shakti's initial issue #7 review](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/7#issuecomment-6922134700) explains US5, requests a real SQLite restart result, and flags misleading checkout copy. The response accepted the wording concern, corrected the bag and footer in [commit 6c998f0](https://github.com/davidjimen2008-spec/is117-brand-studio/commit/6c998f02ce46b6d3dc2ba6782748ef83b2e1003f), and requested a retry. Shakti subsequently verified the wording fix in those locations and recommended changing "No order" to "No real order"; the latest storefront source now uses "No real order." His source-level retry is not proof of an executed SQLite or Pages browser test.

**Student-reported result (November 23):** Demo checkout and reload worked. The student did not supply a reference/total pair or screenshot, so full US4/US5 total checks are not yet verified. **Pending:** implement and test the total display; document phone/keyboard results if tested; obtain classmate's explanation and test suggestion for the new Pages US5 total criterion, reply with implement/investigate/defer/decline decision, and ask for independent retry. Keep [issue #7](https://github.com/davidjimen2008-spec/is117-brand-studio/issues/7) open until those steps are recorded. If a reviewer is unavailable, notify Professor Williams.

### Submission

Submit one direct link to this [Plan](https://github.com/davidjimen2008-spec/is117-brand-studio/blob/main/PLAN.md) in the Canvas text entry. The plan links the original research, storefront/code, reviewer issue and evidence. GitHub Pages storefront URL should be checked by the student in a browser before relying on it as a live demonstration. The November 30 deadline has already passed; do not imply an on-time submission or that Canvas was submitted automatically.
