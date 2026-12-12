# Micro-issue and PR protocol

## Work one issue at a time
1. Read the accounting prerequisite.
2. Write your own 3–5 line explanation and manual example.
3. Implement the minimum task (one concern).
4. Add a test or demonstrable evidence.
5. Open a PR containing `Closes #<issue-number>`.
6. Include a learning reflection.
7. Merge and close after reviewing the accounting result.

## Issue template for future work
**Learning objective:** one accounting concept.  
**Manual exercise:** sample transaction(s), expected Dr/Cr or classification.  
**Backend (.NET):** one DTO, endpoint, validator or test.  
**Frontend (React):** one small component or interaction (if appropriate).  
**Acceptance criteria:** concise checkboxes with explicit examples.  
**Out of scope:** what this issue deliberately does not cover.  
**Evidence:** explanation + sample API/test/screenshots.

## Suggested issue sizes
- XS: accounting research/manual example (no code).
- S: small API or UI change plus one or two tests.
- Split any issue that demands database + API + UI + complex rules together.

## Definition of done
- Correct accounting explanation and independent manual example.
- Minimal tested implementation or clearly marked research note.
- No silent assumptions or unbalanced posted entries.
- PR links issue; screenshots/requests and learning reflections included.
- Roadmap is not marked implemented just because an issue was created.

## Suggested branch names
`learning/001-accounting-equation`, `feature/002-account-types`.

## PR checklist
- [ ] Accounting rule explained in own words
- [ ] Manual example and expected result included
- [ ] Small scope; no unnecessary AI
- [ ] Tests pass / screenshots provided
- [ ] Errors and accessibility checked where relevant
- [ ] Link issue: `Closes #N`
