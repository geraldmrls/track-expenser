import "./Transactions.css";

import type { Transaction } from "../../App";
import type { TransactionType } from "../../App";

type TransactionsProps = {
  transactions: Transaction[];
  type: TransactionType
};

function Transactions({ transactions}: TransactionsProps) {

  function showSymbol(transaction: Transaction){
    if(transaction.type!=="expense"){
      return "+"
    }else{
      return "-"
    }

  }

  return (
    <>
      <div className="list-header">Transactions</div>

      {transactions.length === 0 && (
        <div className="empty">No transactions yet. Add one above.</div>
      )}

      {/* <!-- example transaction (delete this when building in React) --> */}
      {transactions &&
        transactions.map((transaction) => {
          return (
            <div className="transaction" key={transaction.id}>
              <div className="transaction-left">
                <div className={`dot ${transaction.type==="income" ? "income" : "expense"}`}></div>
                <div>
                  <div className="t-name">{(transaction.description).charAt(0).toUpperCase() + transaction.description.slice(1)}</div>
                  <div className="t-meta">{transaction.category} · Jan 1</div>
                </div>
              </div>
              <div className="transaction-right">
                <div className={`t-amount ${transaction.type==="income" ? "income" : "expense"}`}>{showSymbol(transaction)}${transaction.amount}</div>
                <button className="delete-btn">✕</button>
              </div>
            </div>
          );
        })}
    </>
  );
}

export default Transactions;
