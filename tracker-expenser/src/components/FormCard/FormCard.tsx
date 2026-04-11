import { useState } from "react";
import type { Dispatch, SetStateAction } from "react";

// css
import "./FormCard.css";

// types
import type { Transaction } from "../../App";
import type{ TransactionType } from "../../App";

type FormProps = {
  setTransaction: Dispatch<SetStateAction<Transaction[]>>;
  type: TransactionType
  setType: Dispatch<SetStateAction<TransactionType>>
};

function FormCard({ setTransaction, type, setType }: FormProps) {
  const [description, setDescription] = useState<string>("");
  const [amount, setAmount] = useState<string>("");
  const [category, setCategory] = useState<string>("");
  const [isEmpty, setIsEmpty] = useState<boolean>(false);

  // change transaction type
  function changeType(selectedType: TransactionType) {
    setType(selectedType);
  }

  // save description input
  function saveDescription(event: React.ChangeEvent<HTMLInputElement>) {
    setDescription(event.target.value);
  }

  // save amount
  function saveAmount(event: React.ChangeEvent<HTMLInputElement>) {
    setAmount(event.target.value);
  }

  // save category
  function saveCategory(event: React.ChangeEvent<HTMLSelectElement>) {
    setCategory(event.target.value);
  }

  // add transaction
  function addTransaction() {
    if (description === "" || amount === "" || category === "") {
      setIsEmpty(true);
      return;
    } else {
      setTransaction((prev) => {
        return [
          ...prev,
          {
            id: crypto.randomUUID(),
            description: description,
            amount: Number(amount),
            category: category,
            type: type,
          },
        ];
      });
      setIsEmpty(false)
    }

    setType("income");
    setDescription("");
    setAmount("");
    setCategory("");
  }

  return (
    <div className="form-card">
      <h2>Add transaction</h2>

      <div className="type-toggle">
        <button
          className={`type-btn ${type === "income" ? "active-income" : ""}`}
          onClick={() => changeType("income")}
        >
          + Income
        </button>
        <button
          className={`type-btn ${type === "expense" ? "active-expense" : ""}`}
          onClick={() => changeType("expense")}
        >
          - Expense
        </button>
      </div>

      <div className="field">
        <label>Description</label>
        <input
          value={description}
          type="text"
          placeholder="e.g. Salary, Rent..."
          onChange={saveDescription}
        />
      </div>

      <div className="field-row">
        <div className="field">
          <label>Amount</label>
          <input
            value={amount}
            type="number"
            placeholder="0.00"
            min="0"
            onChange={saveAmount}
          />
        </div>
        <div className="field">
          <label>Category</label>
          <select value={category} onChange={saveCategory}>
            <option>Select...</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Housing</option>
            <option>Salary</option>
            <option>Entertainment</option>
            <option>Health</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <button className="add-btn" onClick={addTransaction}>
        + Add transaction
      </button>

      {isEmpty && <div className="empty-fields">Please fill out the form</div>}
    </div>
  );
}

export default FormCard;
