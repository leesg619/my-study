# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

A personal study monorepo with two coexisting systems:

1. **A static GitHub Pages site** (repo root) — the canonical, actively-maintained place for lecture notes. Hosted at `https://leesg619.github.io/my-study/`.
2. **Practice code projects** under `spring-study/*/practice/` and `test-code-study/*/practice/` — independent Gradle/Spring Boot projects with real, runnable code (not legacy).

The old convention was one `README.md` per course folder with notes in Markdown. That has been superseded by the site for every course that has one. The READMEs of `practical-test-guide`, `spring-introduction`, `spring-core-basic`, and `spring-core-advanced` remain under `spring-study/` and `test-code-study/`. Their original `README.md` files are now trimmed to a one-line pointer at the site plus a `git show <commit>~1:<path>` command to recover the original text from history — **do not restore or re-edit these READMEs**; edit the corresponding HTML section pages instead.

## The site: architecture

Pure static HTML/CSS/vanilla JS, no build step, no bundler, no npm — every page just loads shared assets via plain `<script src>`/`<link>` tags and works by opening the file directly (no `fetch()`-based includes, since those break under `file://`).

- `index.html` — homepage; renders course cards from `assets/js/courses.js` via `renderCourseCards()`.
- `assets/css/style.css` — the only stylesheet, shared by every page. Defines a fixed light theme via CSS variables (dark mode was removed on purpose), responsive breakpoints, and code block / blockquote / table styling.
- `assets/js/layout.js` — the shared rendering engine. Exposes `initSectionPage()`, `initCourseIndexPage()`, `renderCourseCards()`, `renderSectionList()`. These read a per-page config object and a course's `sections.js` array, then inject the header/breadcrumb, table of contents, and prev/next nav into `#layout-root` and `main.content` — nothing about layout is hand-written per page.
- `assets/js/courses.js` — single array (`window.COURSES`) driving the homepage card list. One object per course: `{ tag, title, description, href }`.
- `<course-folder>/sections.js` — single source of truth for one course's section order/titles/links (`window.SECTIONS`, array of `{ id, title, href }`). The TOC, breadcrumb, and prev/next links on every section page in that course are derived from this array — nothing else needs to change when reordering or renaming a section.
- `<course-folder>/index.html` — course landing page; lists sections via `renderSectionList()`. If `SECTIONS` is empty, it renders a "no sections yet" message instead of an empty list (see `spring-core-advanced`, which has no content yet).
- `<course-folder>/_section-template.html` — copy this to add a new section. Not linked from anywhere (leading underscore keeps it out of Jekyll's way too, though `.nojekyll` at the root disables Jekyll processing entirely for the whole site).
- `<course-folder>/section-NN.html` — one page per section (or one page per *group* of related sub-topics — see `practical-test-guide` and `spring-core-basic`, which each group ~3-4 original subheadings per page rather than going 1:1).

### Adding a new section

1. Copy `_section-template.html` in the target course folder to `section-NN.html`.
2. Set `data-current` on `#layout-root` and `currentId` in the `initSectionPage(...)` call to match the new section's `id`.
3. Fill in the content (plain `h2`/`h3`/`ul`/`pre code`/`blockquote` — no markdown).
4. Append `{ id, title, href }` to that course's `sections.js`.

### Writing Inflearn-course notes: lecture first, then fact-check

This routine applies to every Inflearn course on the site:

| Folder | Instructor | `courseId` | PDF folder | Written from or checked against the lecture |
|---|---|---|---|---|
| `java-basic` | 김영한 | 332506 | yes | yes |
| `java-intermediate-1` | 김영한 | 333308 | yes | yes |
| `java-intermediate-2` | 김영한 | 333482 | yes | yes |
| `java-advanced-1` | 김영한 | 334352 | yes | yes |
| `database-introduction` | 김영한 | 338210 | yes | yes |
| `practical-test-guide` | 박우빈 | 329295 | no | yes |
| `spring-introduction` | 김영한 | 325630 | no | **no** (moved from the old README) |
| `spring-core-basic` | 김영한 | 325969 | no | **no** (moved from the old README) |
| `spring-core-advanced` | 김영한 | look it up first | no | no notes yet |

PDFs live in `<course>/<course>-pdf/` (gitignored). Update this table when a course is added or checked.

Out of respect for the instructor, section pages must **not** be a transcription or paraphrase-of-the-slides. The lecture content (via MCP) is the primary source; the PDF may only be used afterward as a secondary accuracy check, never as the thing being rewritten. If `get_lecture_content` fails (e.g. `forbidden` because the connected account doesn't own the course), say so and stop — don't fill the gap from memory and present it as lecture content.

1. **Lecture → HTML draft.** Call the Inflearn MCP's `get_curriculum` (with that course's `courseId`) to map section/unit IDs — PDF chapter numbers don't line up 1:1 with video units (one PDF file can span several units, e.g. "1. Object 클래스" = units 212188–212198). Then call `get_lecture_content` for each relevant unit — it returns a timestamped breakdown of what the instructor actually said (explanation flow, analogies, example code, verbatim quotes), not just slide text. Skip units that are just "문제와 풀이" (quiz) or pure environment setup.
2. Write the section page by paraphrasing that explanation flow, examples, and reasoning in your own words. Keeping the instructor's underlying teaching structure (e.g. problem → limitation → solution, or bad-example → good-example) is fine and often correct when that's genuinely how the concept was taught — the thing to avoid is mechanically reproducing the MCP response's own `도입/본론/마무리` template on every section regardless of content.
3. **PDF → fact-check pass, not content source.** After the HTML draft exists, open the matching PDF (`<course>/<course>-pdf/<N>. <제목>.pdf`) only to verify technical details the audio transcript tends to blur — exact method signatures, diagram structure, precise terminology — and correct the draft accordingly. Never copy the PDF's wording, bullet structure, or layout; never add content that's in the PDF but wasn't already covered by the lecture-based draft. If nothing is wrong, make no edit — most sections pass with zero changes. Don't stop at a keyword grep: identifiers can differ between classes in the same chapter (중급 2편's `bigger` vs `getBigger`), so read the chapter's full text. Where the lecture and PDF disagree, prefer the PDF — it carries later corrections, marked as `영상 오류 정정` notes or `~~struck-through~~` text.
   - **No PDF** (see the table): check identifiers, signatures and behavior against that course's practice project first, then the official docs or library source for the version the project uses. Run example code that isn't in the practice project when it can be run, and report what was left unverified.
4. Match the site's existing bullet-heavy note style: `h2`/`h3` headings + short `<li>` bullets, `<strong>`/`<code>` for key terms, `→` arrows to show cause/effect, minimal prose paragraphs. Use a plain `<table>` for side-by-side comparisons (see "Tables" below). See `java-advanced-1/section-01.html` as the reference style — do not write essay-style paragraphs even though the source material is conversational. Add diagrams where they help (see "Diagrams" below).
5. Add a `<blockquote>` right under the `<h1>` crediting the instructor/course and stating the page is a personal paraphrase of the lecture, not a copy of it. Copy the wording from an existing page. Don't add it to a course whose notes haven't been checked against the lecture.
6. When asked to do a standalone fact-check pass over an already-written course (no new drafting), just repeat step 3 section-by-section: read the PDF (or the "No PDF" sources), read the matching `section-NN.html`, compare, and either report "확인 완료 — 오류 없음" or fix the specific inaccuracy via `Edit`. Keep reports terse and one section at a time rather than batching the whole course into one message.

### Diagrams in section pages

Add inline SVG diagrams for concepts the reader would otherwise have to picture in their head: memory layout, timelines, queues, state transitions, object references. `java-advanced-1/section-01.html` is the reference.

- **How many**: usually 2–5 per page, and none if nothing on the page needs one. Keep side-by-side comparisons as a `<table>`. No decorative images, animation, or per-page designs.
- **Source**: draw from the lecture-based draft and compose the picture yourself. Never redraw or trace a PDF figure, and don't bring in PDF-only numbers or examples. If a diagram assumes a number or exaggerates a scale, say so in its `<figcaption>`.
- **Placement**: right after the bullets that explain the concept, not before the terms in it are introduced. The diagram supplements the text and doesn't replace it.
- **Markup**: `<figure class="diagram">` with an `<svg viewBox="0 0 480 H" role="img" aria-label="...">` and a one-line `<figcaption>`. Use the `.diagram` classes in `assets/css/style.css` (`tone-a`/`tone-b`/`tone-c`, `soft`, `frame`, `axis`, `title`, `muted`, `mid`, `on-tone`) instead of inline colors. Label shapes with text so meaning never depends on color alone.
- **Check**: look at every diagram in the browser at desktop and mobile width. Labels must not be clipped or overlap, and must stay readable at 375px.

### Tables in section pages

- Use one when the same attributes are compared across several items (빅오, 구현체 비교, 계층별 테스트 방식) and nothing is lost compared with bullets.
- When the first column names the row, mark it up as `<th scope="row">`, not `<td>`, so the name doesn't break mid-word on narrow screens.
- The table must not scroll sideways at 375px. Shorten header cells first, then cell text; if it still scrolls, go back to bullets.

### Adding a new course

1. Create a new folder at the repo root (sibling to `java-intermediate-1`).
2. Copy that course's `index.html`, `_section-template.html`, and `sections.js` as a starting point, and adjust `courseTitle`/`courseHome` in each page's `initSectionPage`/`initCourseIndexPage` call.
3. Add one entry to `assets/js/courses.js`.
4. If it's an Inflearn course, add a row to the course table above and a 복습 가이드 to its `index.html` (see below).
5. If the course has a PDF folder, put it at `<course>/<course>-pdf/` **before staging anything** and confirm with `git check-ignore`. The downloaded folder name (e.g. `java-mid2-v20251124`) doesn't match the `*-pdf/` rule in `.gitignore`, so the copyrighted PDFs would otherwise be committed.

### Course index page: 복습 가이드 (Inflearn courses)

An Inflearn course's `index.html` ends with a short `<h2>복습 가이드</h2>` block — a note to future-me on how to re-review a chapter. The three spring courses don't have one yet; add it only when asked. `java-basic/index.html` and `java-intermediate-1/index.html` are the reference; copy that block and swap the IDs/titles.

- **Placement**: *below* `<h2>섹션 목록</h2>` + `#section-list` (the section list stays first), as the last thing in `main.content`.
- **3-step order per chapter** (`<ol>`): ① PDF 강의자료 — 해당 챕터 PDF → ② 정리 노트 — 이 사이트의 해당 섹션 페이지 → ③ 정리 영상 — 인프런에서 그 챕터의 마지막 "정리" 강의 하나. Keep step ① that terse: **no local folder paths or file-naming notes** (they change, and the PDF folder is gitignored anyway — never link to a PDF).
- **"다음으로" line**: one `<p>` pointing at the course's final "다음으로" lecture (video link + its section note) as the place to restart after a long break.
- **Per-chapter shortcut list** inside a collapsed `<details>` ("챕터별 노트 · 정리 영상 바로가기"): one `<li>` per chapter (excluding "다음으로") = section link · "정리 영상" link. Get unit IDs from `get_curriculum` — use the unit titled `정리` in each curriculum section. Link format: `https://www.inflearn.com/courses/lecture?courseId=<id>&amp;unitId=<id>` (escape `&` as `&amp;`).
- If a chapter has no `정리` unit (e.g. 중급 1편 ch.7, ch.9 — the "…1" half of a two-part topic; 중급 2편 ch.6–7, summarized in ch.8), write "정리 영상 없음 → N장 정리 영상으로" pointing at the next chapter whose `정리` covers it instead of linking an arbitrary unit.
- **Courses that don't follow the 정리/다음으로 pattern**: keep the same block and swap in the closest real unit. `practical-test-guide/index.html` is the reference — step ① links the lecture's "강의자료 모음" unit (no PDF), step ③ uses the "키워드 정리" units, and the closing "테스트를 작성하는 마음가짐" unit replaces "다음으로". Call each unit by its real title, and never link an unrelated unit just to fill a slot.
- Hardcode this list as static HTML (not generated from `sections.js`) so it renders without JS.

### Gotchas learned the hard way

- **The lecture PDFs' Korean text extracts as garbage** (embedded AppleSDGothicNeo with no ToUnicode map; PyMuPDF gives `�`, pypdf gives odd Unicode like `৘৻ ୊ܻ`). Fix: extract with pypdf, then map each char `chr(1086 + i)` → the i-th Hangul syllable of KS X 1001 (decode bytes `0xB0A1`–`0xC8FE` with `euc-kr`, skipping invalid). Result is readable enough to fact-check, with occasional swapped syllables — including in headings, so locate chapters by line number or ASCII identifiers rather than grepping Korean titles.
- **The MCP lecture summaries are machine-transcribed and contain errors** (e.g. `Object.hash` for `Objects.hash`, `Deque.pop` described as `pollLast`, "소문자 `T`"). Don't copy claims or identifiers from them unchecked. For JDK internals the PDF doesn't cover, check the JDK's `lib/src.zip`.
- **Never let a `*/` appear inside a `/** ... */` block comment**, even as part of a word — it silently closes the comment early and corrupts everything after it (bit us once in `layout.js`; the file that got broken loaded fine over HTTP with a 200, so a network check alone won't catch this — you have to actually execute/parse the JS).
- **Escape `<`/`>` inside `<pre><code>` blocks** whenever the sample code contains generics (`List<String>`) or literal HTML tags — otherwise the browser parses them as real markup instead of text.
- After editing anything under `assets/`, verify by actually starting a local server and loading pages in the browser tool (checking console errors + `get_page_text`/screenshots) — a plain `curl`/`fetch` 200 does not prove the JS parsed or executed correctly. The browser may also keep serving a cached `style.css` after a reload, so check computed styles; if they're stale, refetch with `fetch(url, {cache: 'reload'})` first.

### Local preview

`.claude/launch.json` defines a `static-site` config (`python -m http.server 4321`) for the Browser tool's `preview_start`. Opening files directly via `file://` also mostly works except that some sandboxed preview contexts silently skip script execution — prefer the HTTP server for anything that must actually render JS-driven content.

## Commits

- Commit or push only when asked ("커밋푸시" means both).
- Message: one lowercase English line, no type prefix, naming the course — e.g. `add diagrams to spring-core-basic notes`, `fix CGLIB class name and code typos in spring-core-basic notes`. This repo's format takes precedence over the `type(scope):` format of the `angular-commit` skill.
- Split by kind of change: content fixes, diagrams/tables, new sections, and credits/review guide go in separate commits.
- Stage files by name, not `git add -A`, and leave out untracked files that aren't part of the work (report them instead).

## Practice code projects

Three independent Gradle projects, each with its own wrapper — there is no root Gradle build aggregating them:

- `spring-study/spring-introduction/practice/intro/`
- `spring-study/spring-core-basic/practice/core/`
- `test-code-study/practical-test-guide/practice/cafekiosk/`

All are Spring Boot 3.x / Java 17, using JUnit 5 (`useJUnitPlatform()`). `cd` into a project directory before running Gradle — there's nothing to run from the repo root.

```bash
./gradlew test              # run all tests in that project
./gradlew test --tests "com.practice.core.beanfind.ApplicationContextInfoTest"   # single test class
./gradlew build              # full build
```

On Windows use `gradlew.bat` instead of `./gradlew`.
