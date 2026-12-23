# Micro-issue and PR protocol

The original accounting, API, React and SQL learning issues are prerequisites. See [preflight](roadmap/preflight.md). The [60-session roadmap](roadmap/README.md) is a canonical plan, not sixty pre-created issues or deadlines.

## Work one small slice at a time

1. Read the assignment. Write the business rule in your own words; predict the result manually, or record a baseline and evaluation plan.
2. Reuse the existing issue if it covers the work; otherwise create a focused issue just in time. Split larger sessions into migrations, backend, UI, tests, benchmark and reflection as appropriate.
3. Start a branch from the current passing base, e.g. `practice/day-05-receipts` or `practice/day-44-variance-agent`. Preserve prior features and source-document links.
4. Implement minimum scope, run relevant unit/integration/UI tests or reproducible experiment; document setup and data reset.
5. Open a PR with issue link and assignment, manual expected results, actual evidence, review question and surprise change. Use `Closes #N` only if all issue criteria are met.
6. Review business correctness, failure paths, security and unnecessary complexity before merging. Mark the session done only after its tests/evidence are merged.

## Issue template

- **Day / prerequisite:** roadmap link and previous gate.
- **Business scenario:** actor and problem.
- **Scope and sample:** fixture ID, expected result, out-of-scope items.
- **Approach:** chosen baseline and why; if ML/AI, model/solver alternatives.
- **Acceptance criteria:** concrete cases and unchanged state on failure.
- **Evidence:** tests, screenshots/API examples, actual metrics, source trace, limitation and next question.

## PR checklist

- [ ] Manual transaction/result or baseline documented; exact business numbers independent of AI.
- [ ] Tests and setup/reset evidence; boundary, failure and retry cases as applicable.
- [ ] Any AI output has grounding/validation and safe fallback; no unauthorized reads/writes; no secret or private data.
- [ ] For ML/DL: frozen split, model and data version, baseline, quality/cost.
- [ ] For optimization: objective and independently validated constraints.
- [ ] For agents: actual tool traces, bounded calls/time and simpler workflow comparison.
- [ ] UI review includes role/authorization and action evidence when relevant.
- [ ] Review question and surprise change explained; issue link and small scope.

No commits to another contributor's branch without permission. Never merge or close their existing PR/issue merely to satisfy a roadmap checkbox. Use [evaluation rubric](roadmap/evaluation.md) at every phase gate.
