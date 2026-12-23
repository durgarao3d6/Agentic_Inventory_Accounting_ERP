# Proposed architecture and decisions

**Status:** design target, not implemented. The inspected default branch is documentation-only. Adopt the existing planned ASP.NET Core Web API + React/Vite approach; integrate reviewed scaffold work before adding new modules. No premature microservices.

## System context

```mermaid
flowchart TD
    UI["React + TypeScript"] --> API["ASP.NET Core API / authenticated company and role"]
    API --> ERP["Application services: inventory, sales, purchasing, accounting, banking, reporting"]
    ERP --> PG[("PostgreSQL: stock and posted journals")]
    API --> Intelligence["Intelligence modules: predictions, solvers, LLM and bounded workflows"]
    Intelligence --> Read["Typed authorized read tools"]
    Read --> ERP
    Intelligence --> Draft["Proposal / evidence displayed to user"]
    Draft --> Approve["Separate authenticated approval API"]
    Approve --> ERP
    ERP --> Audit["Transactional audit / outbox as needed"]
```

No agent or model may access the DB, execute arbitrary SQL, modify stock, post journals, send supplier messages or approve a payment. An AI proposal is not an ERP transaction. Approval revalidates source versions, roles, policies and constraints inside the business service. The sandbox approver in Day 52 can create only one internal Unsent PO; a PO is not a journal or confirmed inbound stock.

## Target solution structure

Start with a few projects, add folders/projects when real code requires them. The paths below are suggested, not present on main today.

```text
backend/
  src/
    Erp.Api/                    # HTTP endpoints, auth, DI, Problem Details, OpenAPI
    Erp.Domain/                 # entities, value objects, invariants by business module
    Erp.Application/            # use cases, module contracts, DTOs and validations
    Erp.Infrastructure/         # EF Core/Postgres migrations, outbox, adapters
    Erp.Intelligence/           # added incrementally: inference, optimization, LLM/tools
  tests/
    Erp.UnitTests/
    Erp.IntegrationTests/
frontend/                       # reviewed React + TypeScript + Vite UI
  src/features/                 # inventory, sales, purchasing, finance, assistant
  src/shared/                   # API client, accessibility and shared components
ml/                             # later: Python experiments, training scripts, manifests
  datasets/                     # synthetic generators and split manifests, no private records
  models/                       # artifact manifest; large binaries stored outside Git
evals/                          # later: versioned grounded and adversarial test cases
docs/
  exercises/                    # existing learning notes and scratch SQL scripts
  roadmap/                      # canonical 60-session assignments, fixtures and evidence gates
```

Use dependency inversion, domain/application services and explicit module contracts, not boilerplate for every entity. Start with a single PostgreSQL DB and unit of work for coupled business transactions. Keep migrations distinct from educational scratch SQL.

## ADRs

- **ADR-001 — accounting-first:** exact decimal money, valid accounting periods and accounts, balanced and immutable posted journals, source-linked reversals. Stock at actual historical cost rather than selling price.
- **ADR-002 — modular monolith:** modules share a transactional DB; schema boundaries `core`, `inventory`, `sales`, `purchasing`, `accounting`, `banking` as needed. Reports and intelligence read application contracts. Split processes only with measured need.
- **ADR-003 — vertical slices:** each PR delivers a small business or learning outcome with tests and manual evidence; one session may span multiple issues.
- **ADR-004 — persistence:** teaching DTOs/scratch SQL remain isolated. Day 1 introduces migration/seed/reset, Day 4 posts opening balances; never mix fixture and live tables.
- **ADR-005 — identity and security:** derive CompanyId and role from trusted authenticated context; enforce scoped repository queries, composite FKs and tool authorization; use restricted test claims only in isolated local tests. Never infer identity from prompt text. Public repo uses only synthetic data.
- **ADR-006 — hybrid intelligence:** choose rules before ML, simple statistical baselines before deep learning, optimization for constrained decisions, LLM/RAG for language/evidence, agent only for variable investigations. Compare against a simpler approach and retain only proven value.
- **ADR-007 — bounded agent and approval:** typed read tools, explicit source IDs, max calls/time/cost, fail closed on unauthorized or uncertain results. Human approval is a separate versioned/idempotent command, not chat confirmation.
- **ADR-008 — retriable workflows:** use unique company/source event or idempotency keys; atomically update stock and posting when part of same use case. Where dispatch/invoice are separate events, show partial state and reconcile/retry durably. Add an outbox for post-commit side effects only when needed. Preserve [sale/PDF retry lesson](sale-and-invoice-retries.md).
- **ADR-009 — evaluation and portability:** provider-neutral typed interfaces, stable feature schema/model versions, frozen holdouts, deterministic golden tests, trace evidence, safe fallback. Avoid a particular agent framework commitment before tool/eval requirements are demonstrated.

## Technology choices and test boundaries

| Layer | Proposed technology | Evidence |
| --- | --- | --- |
| Business | C#, ASP.NET Core, EF Core, PostgreSQL | xUnit and real transactional integration tests; concurrent reservation, idempotency, reconciliation and tenant denial |
| UI | React, TypeScript, Vite | Vitest + React Testing Library; API-driven states; review exact proposed action |
| Prediction | Python / sklearn, LightGBM or ML.NET | Frozen temporal splits, baseline/champion comparisons, model + preprocess versions |
| DL | PyTorch or TensorFlow optional | Controlled holdout and inference cost; no neural requirement when baseline wins |
| Optimization | OR-Tools or simpler deterministic algorithms | Independent constraint and objective checks, feasible vs optimal vs infeasible |
| LLM/RAG | Microsoft.Extensions.AI or equivalent provider abstraction, access-filtered retrieval | Fake provider tests and optional real-model evals, factual/source checks |
| Agents | Local bounded orchestration, optional scoped read-only MCP | Tool traces, role validation and fixed-workflow comparisons; no unrestricted tool surface |
| Operations | Structured logs/traces, CI, model registry and monitoring | Correlation IDs, redact sensitive data, resilience and rollback tests |

Wolverine, Marten/event sourcing, message brokers and other specialized frameworks may be explored after clear requirements and ADRs, not imposed on every module. Choose a supported .NET SDK when scaffolding and pin actual versions in source. Do not claim any planned endpoint exists until merged and tested.

## Interfaces and state

- API controllers/endpoints call use-case handlers; business errors use well-defined Problem Details/status codes. Global exception handling logs unexpected errors without leaking stack traces.
- Read tools expose typed, minimal DTOs: company from authenticated context, metric/period/as-of, currency, source ID, data version, evidence. No raw SQL or file reads.
- Predictions include estimate, model version, confidence/limitations as appropriate. Optimizer outputs include constraint status and assumptions. Neither changes transactional state.
- Keep financial fixture, planning scenarios and synthetic model datasets explicitly separate.
- State-changing APIs validate payload, permissions, period, version and idempotency key; audit actor, source and resulting IDs. Reports derive from posted journals; a balanced TB alone is not proof of full correctness.

[Roadmap](roadmap/README.md) · [Fixtures](roadmap/fixtures.md) · [Release gates](roadmap/evaluation.md)
