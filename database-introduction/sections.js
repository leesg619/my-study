/**
 * Single source of truth for this course section order, titles, and links.
 * The header crumb, table of contents, and prev/next nav on every section
 * page are all generated from this array — adding a section here is enough
 * to wire it into the shared layout.
 *
 * To add a new section:
 * 1. Copy _section-template.html to section-XX.html (zero-padded).
 * 2. Set data-current and currentId inside it to match the id below.
 * 3. Append an entry to this array.
 *
 * Numbers follow the lecture chapters. Chapter 1 (course intro and MySQL
 * installation) has no notes, so the list starts at 2.
 */
window.SECTIONS = [
  { id: "section-02", title: "2. 데이터베이스 소개", href: "section-02.html" },
  { id: "section-03", title: "3. 데이터베이스 시작", href: "section-03.html" },
  { id: "section-04", title: "4. SQL - 데이터 관리", href: "section-04.html" },
  { id: "section-05", title: "5. SQL - 조회와 정렬", href: "section-05.html" },
  { id: "section-06", title: "6. SQL - 데이터 가공", href: "section-06.html" },
  { id: "section-07", title: "7. SQL - 집계와 그룹핑", href: "section-07.html" },
  { id: "section-08", title: "8. 다음으로", href: "section-08.html" },
];
