import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AccountTypeTable } from "./AccountTypeTable";

const accountTypes = [
  {
    type: "Asset",
    meaning: "Resources the business owns or controls.",
    example: "Cash",
    normalBalance: "Debit",
  },
  {
    type: "Liability",
    meaning: "Amounts the business owes to others.",
    example: "Accounts Payable",
    normalBalance: "Credit",
  },
  {
    type: "Equity",
    meaning: "Owner's residual claim after liabilities.",
    example: "Capital",
    normalBalance: "Credit",
  },
  {
    type: "Income",
    meaning: "Earnings from business activities.",
    example: "Sales Revenue",
    normalBalance: "Credit",
  },
  {
    type: "Expense",
    meaning: "Costs consumed to earn income.",
    example: "Rent Expense",
    normalBalance: "Debit",
  },
];

describe("AccountTypeTable", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders account types from the API in a table", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => accountTypes,
    } as Response);

    render(<AccountTypeTable />);

    expect(screen.getByRole("status")).toHaveTextContent("Loading account types");

    const table = await screen.findByRole("table", {
      name: /account types and normal balances/i,
    });
    expect(table).toBeInTheDocument();

    expect(screen.getByRole("columnheader", { name: "Type" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Meaning" })).toBeInTheDocument();
    expect(screen.getByRole("columnheader", { name: "Example" })).toBeInTheDocument();
    expect(
      screen.getByRole("columnheader", { name: "Normal Balance" }),
    ).toBeInTheDocument();

    const rows = screen.getAllByRole("row");
    expect(rows).toHaveLength(6);

    expect(screen.getByRole("rowheader", { name: "Asset" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Liability" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Equity" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Income" })).toBeInTheDocument();
    expect(screen.getByRole("rowheader", { name: "Expense" })).toBeInTheDocument();

    expect(screen.getByText("Accounts Payable")).toBeInTheDocument();
    expect(screen.getByText("Rent Expense")).toBeInTheDocument();
    expect(globalThis.fetch).toHaveBeenCalledWith("/api/learning/account-types");
  });

  it("shows an error state when the request fails", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: false,
      status: 500,
      json: async () => ({}),
    } as Response);

    render(<AccountTypeTable />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Could not load account types.");
    expect(alert).toHaveTextContent("500");
  });
});
