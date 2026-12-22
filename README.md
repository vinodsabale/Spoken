# English Daily – React Learning App

A responsive React + Vite learning app. It works without a backend and saves the learner profile, selected language, question answers and last-opened section/index in this browser using LocalStorage.

## Run in VS Code

1. Extract the ZIP.
2. Open the `english-daily-app` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run `npm install` (first time only).
5. Run `npm run dev`.
6. Open the local URL shown in the terminal (usually http://localhost:5173).

To create a production build, run `npm run build`. The deployable website files are created in the `dist` folder. Upload the contents of `dist` to a static host such as Netlify, Vercel, or GitHub Pages.

## Important limitations

- This is a frontend-only app. Login is a local profile form, not secure account authentication.
- Data is stored only in the current browser/device. It does not sync between devices and clearing browser data removes it.
- Login email notifications cannot be sent without a backend or a trusted email service. No email is sent by this app.
- Daily lesson selection changes by local calendar date, using the built-in lesson bank. This is an offline daily rotation, not AI-generated unlimited unique content. The starter content bank is intentionally compact and can be expanded.
- The UI offers Marathi, English, Hindi and Gujarati language choices; lesson translations currently focus on Marathi.
- Browser speech synthesis is used for English read-aloud where supported.

## Hosting

You need Node.js installed to run/build the React project. For hosting, run `npm run build` and publish the `dist` folder. A static host can serve the built site; no server/backend is needed for the current features.


## Latest update
- First and last name inputs are blank (no sample names in placeholders).
- A new LocalStorage namespace is used, so the previous demo profile will not be prefilled.
- MCQ questions show the English question with Marathi meaning underneath.
- Each option shows English first and Marathi meaning below it.
- The correct answer and explanation are hidden until the learner selects an option. After selection, the correct answer, English explanation, Marathi explanation and important word meanings appear.


## Unique content update (QA checked)
The daily learning bank now contains:
- 100 distinct MCQ questions, each with four distinct options, English explanation, Marathi explanation, question translation and Marathi meanings for every option.
- 50 distinct English sentences with Marathi translations.
- 150 distinct vocabulary words with Marathi meanings and example sentences.
- 50 distinct Marathi-to-English word questions with three distinct English options and Marathi meanings for the options.
- One reading paragraph made up of 21 sentences, with a Marathi translation.
- One 12-line shopkeeper conversation, with Marathi meaning shown under every English line.

The daily selection rotates the order based on the local calendar date. The built-in content bank is finite; it does not generate unlimited new lessons with AI.


## Final QA correction
- Find Correct Word now shows a Marathi meaning for each of the three English choices (including distractors); for example: वेळ → Time (वेळ), Team (संघ), Tile (फरशी / टाइल).
- The MCQ daily builder now uses the 100-item bank directly and does not generate questions by cycling a 10-question subset.
- A startup content QA check verifies exact item counts, uniqueness and translation presence.
- A fresh browser-storage namespace prevents old saved demo data and old question positions from being reused.


### Daily reset and progress
The daily learning key uses Asia/Kolkata and changes at 12:00 AM IST. Daily question pools are shuffled deterministically from the full date. Progress is stored in this browser only; it is not synchronized between devices.
