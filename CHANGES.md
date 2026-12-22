# English Daily – Update Notes

## Included updates
- MCQ feedback now shows the correct answer and short example sentences for the other answer choices (excluding the correct choice).
- Vocabulary cards now show a real example-style sentence using the displayed word. The old instruction-style sentence and its Marathi duplicate line are removed.
- Shopkeeper English builds a daily conversation from rotating products, quantities, prices and payment methods so the daily lesson changes.
- Every learning section has a **Complete this section** action. Opening a section marks it **In progress**; completing it marks it **Completed** on the dashboard. Progress is saved in this browser for the current date.
- Added layered shadows, depth, hover lift and 3D-inspired surfaces across the interface, with reduced-motion and mobile handling.

## Run locally
1. Install dependencies with `npm ci`.
2. Start the app with `npm run dev`.
3. Create a production build with `npm run build`.

## Validation
The content QA script passed (100 unique MCQs, 50 unique sentences, 150 unique vocabulary entries and 50 unique word-finding questions). A Vite production build could not be run in this environment because dependency installation did not complete and the Vite executable was unavailable.

## Blank white screen hotfix
- Fixed a startup-breaking `ReferenceError`: `makeDailyShop(seed)` was executed at module scope before `seed` existed. The daily shop conversation is now generated inside the React app from the current date using `useMemo`.
- This error occurred before React could render the login/dashboard, which explains the completely white page.

## Automatic daily reset at local midnight
- The app now derives its day key from the browser/device's local system date, so the date changes at local midnight rather than depending on UTC formatting.
- MCQ, sentence, vocabulary, Find Correct Word, Shopkeeper content rotation and all daily progress use that date key.
- Section positions are now stored per date, so every section starts at item 1 (0 progress) on a new day instead of reopening yesterday's last question/word/sentence.
- Answers and completion statuses remain saved separately by date; yesterday's progress is retained as history but does not count toward today's progress.
- MCQ now uses the 100-question unique bank already included in the project, rotated by date.

## Production-readiness hardening (2026-12-22)
- Daily boundary, displayed date, and live clock now use the explicit `Asia/Kolkata` timezone, so the learning day rolls over at 12:00 AM IST even when the device timezone differs.
- Daily MCQ, sentence, vocabulary, and find-word sets are deterministically shuffled from the full YYYYMMDD date. Each pool is used once per daily set, without duplicates; a new date produces a new order.
- Shopkeeper conversation variants are selected from a full-date seed rather than only the day-of-month.
- Progress indices are clamped to each section's valid range, and malformed local-storage JSON falls back safely instead of crashing app startup.
- Previous days' answer/progress records remain stored under their date keys; the new IST date reads a fresh daily bucket.

## Verification notes
- Source pools verified: 100 unique MCQs, 50 unique sentences, 150 unique words, and 50 unique find-word questions.
- IST rollover verified across 23:59:59 to 00:00:00 IST; daily shuffle verified to change across consecutive dates.
- A full Vite production build could not be completed in this environment because dependency installation did not finish; run `npm ci` and `npm run build` in the deployment environment before publishing.
- User progress remains browser-local (`localStorage`); this build does not provide cross-device/server-side account sync.
