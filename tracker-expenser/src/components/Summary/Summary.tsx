
import "./Summary.css"
// types

type Props ={
  balance: number
  totalIncome: number
  totalExpense: number
}

function Summary({balance, totalIncome, totalExpense}: Props) {
  return (
    <div className="summary">
      <div className="summary-card">
        <div className="label">Balance</div>
        <div className="value">${balance.toFixed(2)}</div>
      </div>
      <div className="summary-card">
        <div className="label">Income</div>
        <div className="value income">${totalIncome.toFixed(2)}</div>
      </div>
      <div className="summary-card">
        <div className="label">Expenses</div>
        <div className="value expense">${totalExpense.toFixed(2)}</div>
      </div>
    </div>
  );
}

export default Summary
