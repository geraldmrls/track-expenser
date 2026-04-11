// components
import Header from "./components/Header/Header.tsx";
import Summary from "./components/Summary/Summary.tsx";
import FormCard from "./components/FormCard/FormCard.tsx";
import Transactions from "./components/Transactions/Transactions.tsx";

import "./App.css";
import { useState } from "react";

export type TransactionType = "income" | "expense";

export type Transaction = {
  id: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
};

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [type, setType] = useState<TransactionType>("income");

  // Total income
  const incomes = transactions.filter((transaction) => {
    return transaction.type === "income";
  });

  const totalIncome = incomes.reduce((initial, income) => {
    return initial + income.amount;
  }, 0);

  // total expenses
  const expenes = transactions.filter((transaction) => {
    return transaction.type === "expense";
  });

  const totalExpense = expenes.reduce((initial, expense) => {
    return initial + expense.amount;
  }, 0);

  // balance
  const balance = totalIncome - totalExpense;

  return (
    <>
      <div className="app">
        <Header />
        <Summary
          balance={balance}
          totalIncome={totalIncome}
          totalExpense={totalExpense}
        />
        <FormCard setTransaction={setTransactions} type={type} setType={setType}/>
        <Transactions transactions={transactions} type={type}/>
      </div>
    </>
  );
}

export default App;
