import { render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import App from "./App";

describe("App", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders the learning page heading", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      ok: true,
      json: async () => [],
    } as Response);

    render(<App />);

    expect(
      screen.getByRole("heading", { name: "Accounting Learning ERP", level: 1 }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Account types", level: 2 }),
    ).toBeInTheDocument();

    await screen.findByRole("table", { name: /account types and normal balances/i });
  });
});
