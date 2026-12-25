---
name: new-course
description: 강의 제목을 받아 폴더명을 정하고, 코스 폴더와 그 안의 PDF 폴더를 만든다. 사용자가 "/new-course 강의제목", "새 강의 폴더 만들어줘", "이 강의 폴더명 뭐로 하지", "pdf 넣을 폴더 만들어줘"처럼 새 강의를 시작할 폴더를 원할 때 사용한다. HTML 노트 작성은 하지 않는다.
argument-hint: <강의 제목>
---

# new-course: 강의 폴더 만들기

강의 제목: $ARGUMENTS

제목이 비어 있으면 대화에서 찾고, 거기에도 없으면 사용자에게 묻는다.

## 1. 폴더명 정하기

`<주제>-<난이도>-<편 번호>` 형식의 영문 소문자 kebab-case. 강사명, "실전", 부제는 뺀다.

- 기본편 → `basic`, 중급 → `intermediate`, 고급 → `advanced`, 입문 → `introduction`
- "N편"이 있을 때만 끝에 번호를 붙인다.

| 강의 제목 | 폴더명 |
|---|---|
| 김영한의 실전 자바 - 기본편 | `java-basic` |
| 김영한의 실전 자바 - 중급 2편 | `java-intermediate-2` |
| 김영한의 실전 자바 - 고급 1편, 멀티스레드와 동시성 | `java-advanced-1` |
| 스프링 핵심 원리 - 고급편 | `spring-core-advanced` |

난이도가 없는 제목은 핵심 주제를 2~3단어 영문으로 옮긴다(예: `practical-test-guide`).

## 2. 폴더 만들기

저장소 루트에서 실행한다. 이미 있는 폴더와 파일은 그대로 둔다.

```bash
mkdir -p <폴더명>/<폴더명>-pdf
git check-ignore <폴더명>/<폴더명>-pdf/
```

`git check-ignore`가 경로를 출력해야 정상이다. 출력이 없으면 저작권 있는 PDF가 커밋될 수 있으니, PDF를 넣지 말라고 알리고 `.gitignore`의 `*-pdf/` 규칙을 확인한다.

## 3. 알려주기

정한 폴더명과 PDF 넣을 경로만 짧게 알려주고 끝낸다. `index.html`, `sections.js`, `courses.js`는 사용자가 노트 작성을 요청할 때 CLAUDE.md의 "Adding a new course"에 따라 만든다.
