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
