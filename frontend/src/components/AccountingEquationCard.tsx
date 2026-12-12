import { useEffect, useState } from "react";

type AccountingEquationResponse = {
  assets: number;
  liabilities: number;
  equity: number;
  isBalanced: boolean;
  currency?: string;
};

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
const EQUATION_URL = `${API_BASE_URL}/api/learning/accounting-equation`;

function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(amount);
}

export function AccountingEquationCard() {
  const [data, setData] = useState<AccountingEquationResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadEquation() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(EQUATION_URL, {
          signal: controller.signal,
          headers: { Accept: "application/json" },
        });

        if (!response.ok) {
          throw new Error(
            `Could not load accounting equation (status ${response.status}).`
          );
        }

        const body = (await response.json()) as AccountingEquationResponse;
        if (
          typeof body.assets !== "number" ||
          typeof body.liabilities !== "number" ||
          typeof body.equity !== "number" ||
          typeof body.isBalanced !== "boolean"
        ) {
          throw new Error("Accounting equation response was missing required fields.");
        }

        setData(body);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        const message =
          err instanceof Error
            ? err.message
            : "Something went wrong while loading the accounting equation.";
        setError(message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void loadEquation();

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <section className="card" aria-labelledby="accounting-equation-heading">
      <h2 id="accounting-equation-heading">Accounting equation</h2>
      <p>
        Owner invests INR 100,000 into Bank. Bank is a business asset and owner
        capital is equity.
      </p>

      {loading && (
        <p className="status status-loading" role="status" aria-live="polite">
          Loading accounting equation...
        </p>
      )}

      {error && !loading && (
        <p className="status status-error" role="alert">
          Unable to load the accounting equation. {error}
        </p>
      )}

      {data && !loading && !error && (
        <>
          <dl className="equation-grid">
            <div className="equation-item">
              <dt>Assets</dt>
              <dd aria-label={`Assets ${formatInr(data.assets)}`}>
                {formatInr(data.assets)}
              </dd>
            </div>
            <div className="equation-item">
              <dt>Liabilities</dt>
              <dd aria-label={`Liabilities ${formatInr(data.liabilities)}`}>
                {formatInr(data.liabilities)}
              </dd>
            </div>
            <div className="equation-item">
              <dt>Equity</dt>
              <dd aria-label={`Equity ${formatInr(data.equity)}`}>
                {formatInr(data.equity)}
              </dd>
            </div>
          </dl>

          <p
            className={`status ${data.isBalanced ? "status-balanced" : "status-unbalanced"}`}
            aria-live="polite"
          >
            {data.isBalanced
              ? "Balanced: Assets = Liabilities + Equity."
              : "Not balanced: Assets do not equal Liabilities + Equity."}
          </p>
        </>
      )}
    </section>
  );
}
