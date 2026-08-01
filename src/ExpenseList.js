import { useState } from "react";
import ExpenseItem from "./ExpenseItem";
import Filter from "./Filter";
import { parseLocalDate } from "./dateUtils";

function ExpenseList({ expenseList, onDeleteExpense }) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredExpenses = expenseList.filter((expense) => {
    //     If no filter exists,
    //     keep the item.
    // Otherwise,
    //     check if the category matches.
    // if there is a category, check that the expense exists in the filtered category
    const matchedCategory =
      filterCategory === "all" || expense.category === filterCategory;

    // if there is a search term, check that the chracters exists in the expense description
    const matchedDescription =
      !searchTerm ||
      expense.description.toLowerCase().includes(searchTerm.toLowerCase());

    // if there is a start date, check that the expense date is more than or equals to the start date
    const matchStartDate = !startDate || expense.date >= parseLocalDate(startDate);

    // if there is a end date, check that the expense date is less than or equals to the end date
    const matchEndDate = !endDate || expense.date <= parseLocalDate(endDate);

    return (
      matchedCategory && matchedDescription && matchStartDate && matchEndDate
    );
  });

  return (
    <>
      <Filter
        startDate={startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
        searchTerm={searchTerm}
        filterCategory={filterCategory}
        setFilterCategory={setFilterCategory}
        setSearchTerm={setSearchTerm}
      />

      <h2>Expense List</h2>

      {filteredExpenses.length === 0 ? (
        <p>No expenses to show.</p>
      ) : (
        filteredExpenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onDeleteExpense={onDeleteExpense}
          />
        ))
      )}
    </>
  );
}

export default ExpenseList;
