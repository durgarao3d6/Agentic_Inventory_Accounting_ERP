import { AccountTypeTable } from "./components/AccountTypeTable";

function App() {
  return (
    <main>
      <h1>Accounting Learning ERP</h1>
      <p>Learn accounting first, build software second, explore AI later.</p>
      <section aria-labelledby="account-types-heading">
        <h2 id="account-types-heading">Account types</h2>
        <p>
          Review the five basic account types and their normal balance before
          recording transactions.
        </p>
        <AccountTypeTable />
      </section>
    </main>
  );
}

export default App;
