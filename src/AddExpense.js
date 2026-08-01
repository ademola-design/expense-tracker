function AddExpense({
  description,
  amount,
  date,
  category,
  isSaving,
  setCategory,
  setAmount,
  setDate,
  setDescription,
  handleAddExpense,
}) {
  return (
    <>
      <h2>Add New Expense</h2>

      <form onSubmit={handleAddExpense}>
        <input
          className="add-input"
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Enter description"
          required
        />
        <input
          className="add-input"
          type="number"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="Enter amount"
          min="0.01"
          step="0.01"
          required
        />

        <input
          className="add-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <select
          className="add-select"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option disabled value="Select Category">
            Select Category
          </option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Utilities">Utilities</option>
          <option value="Education">Education</option>
          <option value="Shopping">Shopping</option>
          <option value="Health">Health</option>
          <option value="Others">Others</option>
        </select>
        <button className="add-Btn" disabled={isSaving}>
          {isSaving ? "Saving..." : "Add Expense"}
        </button>
      </form>
    </>
  );
}

export default AddExpense;
