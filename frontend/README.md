# Frontend (React + TypeScript)

Small learning UI for the Accounting Learning ERP.

## Run

```bash
npm install
npm run dev
```

The app runs with Vite (default: http://localhost:5173).

## Build and test

```bash
npm run build
npm test
```

## API configuration

`AccountingEquationCard` loads data from `GET /api/learning/accounting-equation`.
It does not use hardcoded accounting values.

- `VITE_API_BASE_URL` sets the backend base URL (see `.env.example`).
- For local development, Vite proxies `/api` to `http://localhost:5000` by default.
  This avoids browser CORS issues when frontend and backend run on different ports.

If you call the backend directly without the proxy, enable CORS in the ASP.NET Core
API for the frontend origin (for example `http://localhost:5173`) during development:

```csharp
builder.Services.AddCors(options =>
{
    options.AddPolicy("FrontendDev", policy =>
        policy.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod());
});

app.UseCors("FrontendDev");
```

## Sample API response

```json
{
  "assets": 100000,
  "liabilities": 0,
  "equity": 100000,
  "isBalanced": true,
  "currency": "INR"
}
```

## Manual accounting note (debit/credit)

Owner invests INR 100,000 into the business bank account.

- Debit Bank (asset) INR 100,000 (asset increases)
- Credit Owner's Capital (equity) INR 100,000 (equity increases)

The equation balances: Assets (100,000) = Liabilities (0) + Equity (100,000).
