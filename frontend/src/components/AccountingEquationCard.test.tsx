import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AccountingEquationCard } from "./AccountingEquationCard";

describe("AccountingEquationCard", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("loads and displays the accounting equation from the API", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({
        assets: 100000,
        liabilities: 0,
        equity: 100000,
        isBalanced: true,
        currency: "INR",
      }),
    });
    vi.stubGlobal("fetch", fetchMock);

    render(<AccountingEquationCard />);

    expect(screen.getByRole("status")).toHaveTextContent(
      "Loading accounting equation..."
    );

    expect(
      await screen.findByText("Balanced: Assets = Liabilities + Equity.")
    ).toBeInTheDocument();

    expect(fetchMock).toHaveBeenCalledTimes(1);
    const [url, options] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toContain("/api/learning/accounting-equation");
    expect(options.headers).toMatchObject({ Accept: "application/json" });

    expect(screen.getByText("Assets")).toBeInTheDocument();
    expect(screen.getByText("Liabilities")).toBeInTheDocument();
    expect(screen.getByText("Equity")).toBeInTheDocument();

    // INR values are formatted accessibly (visible text and aria-label)
    const amounts = screen.getAllByText(/₹\s?1,00,000\.00/);
    expect(amounts).toHaveLength(2);
    expect(screen.getByText(/₹\s?0\.00/)).toBeInTheDocument();
    expect(
      screen.getByLabelText(/Assets .*1,00,000\.00/)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/Liabilities .*0\.00/)
    ).toBeInTheDocument();
    expect(
      screen.getByLabelText(/Equity .*1,00,000\.00/)
    ).toBeInTheDocument();
  });
});
