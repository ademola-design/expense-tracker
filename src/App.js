import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWallet } from "@fortawesome/free-solid-svg-icons";
import AddExpense from "./AddExpense";
import Summary from "./Summary";
import ExpenseList from "./ExpenseList";
import { useState } from "react";
import Filter from "./Filter";
import data from "./data";

function App() {
  const [expenseList, setExpenseList] = useState(data);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Select Category");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [errorMessage, setErrorMessage] = useState("");


  function handleAddExpense(e) {
    e.preventDefault();

    const price = Number(amount);
    if (!description.trim()) {
      setErrorMessage("Please enter a description.");
      return;
    }

    if (!Number.isFinite(price) || price <= 0) {
      setErrorMessage("Please enter a valid amount greater than zero.");
      return;
    }

    if (!category || category === "Select Category") {
      setErrorMessage("Please select a category.");
      return;
    }

    const id = crypto.randomUUID();
    const newExpense = {
      id,
      description: description.trim(),
      category,
      price,
      date: new Date(date),
    };

    setExpenseList((current) => [...current, newExpense]);
    setAmount("");
    setDescription("");
    setCategory("Select Category");
    setDate(new Date().toISOString().slice(0, 10));
    setErrorMessage("");
  }

  function handleDeleteExpense(id) {
    setExpenseList((e) => e.filter((e) => e.id !== id));
  }

  return (
    <div className="container">
      <div className="app">
        <div className="header">
          <FontAwesomeIcon icon={faWallet} size="2x" />
          <h1>Expenses Tracker</h1>
        </div>

        <div className="grid">
          <div className="sidebar">
            <AddExpense
              description={description}
              amount={amount}
              category={category}
              date={date}
              setDate={setDate}
              setDescription={setDescription}
              setAmount={setAmount}
              setCategory={setCategory}
              handleAddExpense={handleAddExpense}
            />
            {errorMessage && <p className="error-message">{errorMessage}</p>}
            <hr />

            <Summary expenseList={expenseList} />
          </div>

          <div className="expense-list">
            
            <ExpenseList
            expenseList={expenseList}
            onDeleteExpense={handleDeleteExpense}
          />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
