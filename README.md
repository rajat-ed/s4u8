# Science4U – Grade 8 Science and Technology

Science4U is an interactive study and revision companion for Grade 8 Science and Technology in Nepal, based on the CDC Nepal Basic Education Curriculum 2077 (160 hours). Use it alongside lessons and practicals, not instead of them: students read ahead, revise and check what they know; practicals, projects and group work stay in the classroom.

It has eleven units, 82 lessons, 114 interactives (17 of them 3D models and many PhET-style simulations), 227 practice questions with explanations, a full revision system and a fit-to-screen present mode for classroom screens.

## Units

| Unit | Topic | Curriculum codes |
|---|---|---|
| 1 | Scientific Learning | C1.1–C1.2 |
| 2 | Information and Communication Technology | C2.1–C2.6 |
| 3 | Living Beings and Their Structure | C3.1–C3.4.2 |
| 4 | Biodiversity and Environment | C4.1–C4.2 |
| 5 | Life Process | C5.1–C5.3 |
| 6 | Force and Motion | C6.1.1–C6.3 |
| 7 | Energy in Daily Life | C7.1.1–C7.3 |
| 8 | Electricity and Magnetism | C8.1.1–C8.2.4 |
| 9 | Matter | C9.1–C9.6 |
| 10 | Materials Used in Daily Life | C10.1–C10.4 |
| 11 | The Earth and Universe | C11.1–C11.3 |

Each unit has lesson groups (one per curriculum item) followed by a review group: key terms, common mistakes, worked examples, flashcards, a practice quiz, a mistake bank, a revision page (summaries, readiness and a printable card) and sources.

## Opening the site

- **From a folder (no internet needed):** unzip the site and double-click `index.html`. Everything, including the 3D models, works offline.
- **On the web:** upload all files and folders to any static host, for example GitHub Pages (for example a repository `rajat-ed/s4u`, Settings → Pages → deploy from the main branch). Keep the folder structure as it is.

Use a current version of Chrome, Edge, Firefox or Safari.

## Features

- **Home, unit pages and item pages** with progress ticks, “Go to next item”, real study time and a Resume button.
- **Think first** at the start of lessons: pick an answer, then reveal it with the reason.
- **Real illustrations** from OpenStax textbooks, with Explore and Label-quiz modes for the animal cell, plant cell, flower and seeds.
- **Simulations (PhET style: change a quantity and watch the model respond):** Build an atom (protons, neutrons, electrons, ions, isotopes, stability), hydraulic lift, light rays on plane, concave and convex mirrors, echo timer for the speed of sound, strong and weak acids (particles, pH meter, conductivity bulb, magnesium), why alloys are harder (sliding layers), virtual garden (fair test), lever balance, ray diagram lab, water jets, air pressure with height, conduction race, sea breeze, greenhouse gases, waves, series and parallel circuits, molecular magnets, equation balancer, indicator lab, hard-water lather test and more.
- **3D models** (three.js, drawn in code, so they work offline): compound microscope; plant and animal cells; a bacterium, a bacteriophage and a flu virus; a flower with a cut-open ovary; pollination and fertilisation (animated); bean and maize seeds; a robot arm to program; a cut-away thermos flask; bar-magnet fields (one magnet, attracting, repelling); the earth's magnetic field with a compass in Nepal; atoms 1–20; nine molecules (ball-and-stick and space-filling); a salt crystal; six mineral crystals; the solar system, the Milky Way and the real 3D positions of Orion's stars; the solar system forming from a nebula (animated); a cut-away earth. Tap Interact to turn a model and tap its parts; every model has labels and a flat-diagram fallback.
- **Current Nepal data:** tiger census 2026 (429), rhino count 2021 (752), protected areas (23.39%), Census 2021 cooking fuel, cybercrime complaints 2082/83, CO₂ records, National Sound Quality Standard 2069; each chart names its source.
- **Practice questions:** 227 questions (multiple choice, true or false, fill in, written answers), at least three for every curriculum code. Every answer gets an explanation; wrong options explain why they are wrong. Written answers show a model answer and mark scheme. A unit quiz counts as complete at 80% correct.
- **Revision (all saved on the device only):**
  - **Flashcards** with spaced repetition: key terms, lesson key points, formulas and common mistakes, rated Again, Hard, Good or Easy and moved through five Leitner boxes (1, 2, 4, 8, 16 days). The hub shows cards due today; filter by unit, outcome or marked cards.
  - **Practice builder:** a mixed quiz by unit, curriculum outcome, question type and source (all, not yet answered, mistake bank, marked).
  - **Mistake bank:** every wrong answer is saved and asked again until it is answered correctly twice in a row.
  - **Readiness:** red, amber or green for every outcome, from the student's confidence (40%) and quiz accuracy (60%), with a “Revise this next” list.
  - **Mock test** in the Basic Level Examination format: 30 questions, 50 marks, 2 hours (10 MCQ × 1, 8 very short × 1, 8 short × 2, 4 long × 4), with marks by unit following the National Examinations Board grid. Objective answers are marked automatically; written answers are self-marked against a mark scheme. Results by group, unit and outcome, and a command-word guide.
  - **Planner:** enter an exam date or number of weeks; get a day-by-day plan that starts with the weakest outcomes and adds a weekly mock test.
  - **One-page lesson summaries:** key points, formulas, key terms, the main diagram, top mistakes and a worked example that reveals one step at a time.
  - **Mark for revision** on any lesson, question, flashcard or interactive, collected in one list. Search covers lessons, summaries, key terms, questions, interactives, revision tools and marked items.
- **Present mode** for smart boards and projectors (on each unit page). Every slide fits the screen. Use Previous/Next, arrow keys, Page Up/Page Down (clickers), swipe, F for full screen and Esc to exit.
- **Printable notes** for each unit and a one-page revision card (optional export) (printing works when the site is opened from the folder or GitHub Pages).
- **Settings:** theme, text size and Lite mode (flat diagrams instead of 3D).
- **Teacher mode:** open `index.html#teacher` or add `?teacher=1`. It shows the curriculum coverage map (content, activities and assessments; activities that cannot be done online show “Done in class”), a time plan and the VERIFY list.

## Privacy

No accounts and no tracking. Progress, flashcard boxes, the mistake bank, readiness ratings, mock results, the plan and settings are saved only in the browser on that device; Settings → Reset progress clears them.

## Folder structure

```
index.html     the whole app (HTML, CSS and JavaScript in one file)
figs/          safety signs and icons (SVG, PNG)
photos/        OpenStax illustrations and photos (JPG); photos/sm/ holds 640-pixel copies for phones;
               *-blank.jpg copies have the labels removed for label quizzes
models/        three.min.js (r128) for the 3D models
```

## Editing the content (source files)

`index.html` is generated from `src/` by `build.py` (Python 3 and Pillow: `pip install pillow`; then `python3 build.py`).

| File | What it holds |
|---|---|
| `00_shell.html` | Page head, colours, styles and page frame |
| `20_core.js` | Helpers, settings, progress, lesson block renderer |
| `21_tools.js` | Interactive frame, sorter, labeller, quiz engine, 3D scene manager, lightbox |
| `22_sci.js` | Science kit: explorer, tabs, step-through, quick checks, fill-in tables, sliders, charts, calculators, ordering |
| `22b_kit3d.js` | 3D kit: materials, labels, part picking, buttons, model switcher, animation loop for simulations |
| `22c_earthtex.js` | Land map for the 3D globes (embedded, so it works offline) |
| `23_app.js` | Home, unit and item pages, sidebar, search, settings, present mode, teacher mode |
| `24_revise.js` | Revision system: flashcards, practice builder, mistake bank, readiness, mock test, planner, summaries, mark for revision |
| `30_curriculum.js` | Curriculum items, activities and assessments with codes |
| `37_present.js` | Present-mode slides and fit-to-screen scaling |
| `38_figs.js` | Picture list with credits; label positions for real diagrams |
| `39_sources.js` | Sources for each unit, review date, help contacts |
| `40_NN_a_unitN.js` | Lessons, key terms, mistakes, worked examples, practice, revision card and Quick look points for unit N |
| `40_NN_b_ix.js` | Interactives for unit N |
| `41_models_a.js`, `42_models_b.js` | The 3D models |
| `44_qbank.js` | Explanations for every question, lesson tags, extra questions and exam-style written items with mark schemes |
| `45_think.js` | Think-first questions answered in the app |
| `43_sims.js` | The PhET-style simulations added later (atom, hydraulic lift, mirrors, echo, acids, alloys) |

Lesson blocks: `p`, `h3`, `list`, `olist`, `table`, `box`, `think`, `note`, `ix` (interactive name), `fig`, `figs`. Use `[[term|shown text]]` for glossary pop-ups and `**bold**` for key words.

## Sources and credits

Facts and data were last checked in December 2026. The mock-test format follows the National Examinations Board's Assessment Framework for Basic Level Examination (updated January 2025); each unit lists its sources at the end. Pictures: OpenStax Biology 2e, Anatomy and Physiology 2e, College Physics 2e, Chemistry 2e and Astronomy 2e (CC BY 4.0, with third-party photo credits listed on the Image credits page); Servier Medical Art (CC BY 3.0), DBCLS (CC BY 4.0) and CC0 icons via Bioicons; ISO 7010 safety signs via the isosigns package (LPPL 1.3c); Nepal outline and the land map on the 3D globes from Natural Earth (public domain). three.js is MIT-licensed.

Designed by Rajat.
