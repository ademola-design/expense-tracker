import MemoIcon from '@iconify-react/ep/memo';
import CategoriesIcon from '@iconify-react/boxicons/categories';
import TagIcon from '@iconify-react/mdi/tag';

function Summary({expenseList}) {

  const total = expenseList.reduce((sum, expense) => {
    return sum + Number(expense.price || 0);
  }, 0);

  const totalFormatted = total.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
  });

  return (
    <>
      <h2>Summary</h2>
      <div className="summary-list">
        <div className="summary-item">
          <div className="iconbox total">
            <MemoIcon height="1.4em" />
          </div>
          <span>Total Expenses</span>
        </div>
        <div className="total-price">
          <span className="total-text">{totalFormatted}</span>
        </div>
      </div>

      <div className="summary-list">
        <div className="summary-item">
          <div className="iconbox month">
            <CategoriesIcon height="1.4em" />
          </div>
          <span>Catgories</span>
        </div>
        <div className="total-price">
          <span className="month-text">8</span>
        </div>
      </div>

      <div className="summary-list">
        <div className="summary-item">
          <div className="iconbox trans">
            <TagIcon height="1.4em" />
          </div>
          <span>Transactions</span>
        </div>
        <div className="total-price">
          <span className="trans-text">{expenseList.length}</span>
        </div>
      </div>
    </>
  );
}

export default Summary;
