import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWallet } from "@fortawesome/free-solid-svg-icons";
import AddExpense from "./AddExpense";
import Summary from "./Summary";
import ExpenseList from "./ExpenseList";
import { useEffect, useState } from "react";
import { createExpense, deleteExpense, fetchExpenses } from "./expensesApi";

function App() {
  const [expenseList, setExpenseList] = useState([]);
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Select Category");
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [errorMessage, setErrorMessage] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadExpenses() {
      try {
        const expenses = await fetchExpenses();
        if (!ignore) setExpenseList(expenses);
      } catch (error) {
        if (!ignore) setErrorMessage(`Could not load expenses: ${error.message}`);
      } finally {
        if (!ignore) setIsLoading(false);
      }
    }

    loadExpenses();

    return () => {
      ignore = true;
    };
  }, []);

  async function handleAddExpense(e) {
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

    setIsSaving(true);
    try {
      const saved = await createExpense({
        description: description.trim(),
        category,
        price,
        date,
      });

      setExpenseList((current) => [...current, saved]);
      setAmount("");
      setDescription("");
      setCategory("Select Category");
      setDate(new Date().toISOString().slice(0, 10));
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(`Could not save expense: ${error.message}`);
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDeleteExpense(id) {
    try {
      await deleteExpense(id);
      setExpenseList((current) => current.filter((e) => e.id !== id));
      setErrorMessage("");
    } catch (error) {
      setErrorMessage(`Could not delete expense: ${error.message}`);
    }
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
              isSaving={isSaving}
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
            {isLoading ? (
              <h2>Loading expenses…</h2>
            ) : (
              <ExpenseList
                expenseList={expenseList}
                onDeleteExpense={handleDeleteExpense}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
