import { useEffect, useState } from "react";

export type AccountType = {
  type: string;
  meaning: string;
  example: string;
  normalBalance: string;
};

type LoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; items: AccountType[] };

export function AccountTypeTable() {
  const [state, setState] = useState<LoadState>({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const response = await fetch("/api/learning/account-types");
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const data: unknown = await response.json();
        if (!Array.isArray(data)) {
          throw new Error("Unexpected response format");
        }
        if (!cancelled) {
          setState({ status: "ready", items: data as AccountType[] });
        }
      } catch (error) {
        if (!cancelled) {
          const message =
            error instanceof Error ? error.message : "Unable to load account types";
          setState({ status: "error", message });
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  if (state.status === "loading") {
    return (
      <p className="status" role="status" aria-live="polite">
        Loading account types...
      </p>
    );
  }

  if (state.status === "error") {
    return (
      <p className="status error" role="alert">
        Could not load account types. {state.message}
      </p>
    );
  }

  return (
    <table>
      <caption className="sr-only">Account types and normal balances</caption>
      <thead>
        <tr>
          <th scope="col">Type</th>
          <th scope="col">Meaning</th>
          <th scope="col">Example</th>
          <th scope="col">Normal Balance</th>
        </tr>
      </thead>
      <tbody>
        {state.items.map((item) => (
          <tr key={item.type}>
            <th scope="row">{item.type}</th>
            <td>{item.meaning}</td>
            <td>{item.example}</td>
            <td>{item.normalBalance}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
