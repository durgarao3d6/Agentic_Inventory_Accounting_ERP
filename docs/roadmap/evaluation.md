# Daily review and capstone release gate



[Roadmap](README.md) · [Shared fixtures](fixtures.md)

Score yourself only on evidence from completed work. Keep the following questions and scoring rubric with each branch. Technical choices should follow results, not predetermined preference for agents or deep learning.

| Area | Points | Evidence and review question |
| --- | --- | --- |
| Business correctness | 25 | What decision or task does this support? Do results reconcile with authoritative facts and constraints? |
| Technology choice | 20 | What is the simplest baseline? Did added ML, DL or AI improve measurable outcomes? |
| Testing and evaluation | 20 | Which boundaries, errors, holdouts and state checks passed? Are metrics reproducible? |
| Security and reliability | 20 | Can another user access data? Can accidental or repeated writes occur? Is there a safe fallback? |
| Maintainability and explanation | 10 | Can you explain architecture, interfaces, tool/data contracts, logs and test approach? |
| Surprise change | 5 | Can you adapt the requirement without unnecessary rewrite? What trade-off changed? |

## Capstone deliverables

- Runnable cumulative project with the original features preserved, database migrations, seed/reset, setup guide and version control (synthetic data only in this public repository). Architecture, account mapping, source-event and tool contracts.

- Reconciled statements matching the practice fixture and tests for invalid operations, duplicate postings, transaction rollback and role isolation. Document any unsupported accounting cases.

- Model benchmark report with baseline comparisons, champion/challenger, feature/schema versions, reproducible splits and honest costs; optimization models with independent constraint checks.

- 40-case agent evaluation report, actual tool traces, human approvals, security regression tests, fallback tests and no unauthorized writes or disclosures. Practice gate ≥36/40 with all 5 security cases and deterministic tests passing.

- Short demo comparing manual and AI workflows on five specified cases. Note real measured timing and errors; identify candidate features to simplify or remove if advantage is insufficient.

Before a real deployment, involve qualified accounting and security reviewers; validate tax, revenue recognition, inventory costing, jurisdiction, retention, privacy and banking requirements separately. Do not connect external purchasing or real payments during these exercises.
