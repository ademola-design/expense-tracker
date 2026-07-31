import BillsOutlineIcon from '@iconify-react/healthicons/bills-outline';
import DeleteOutlineRoundedIcon from '@iconify-react/material-symbols/delete-outline-rounded';
import CartIcon from '@iconify-react/mdi/cart';
import PetrolPumpIcon from '@iconify-react/mdi/petrol-pump';
import MovieLineIcon from '@iconify-react/mingcute/movie-line';
import Education16Icon from '@iconify-react/qlementine-icons/education-16';
import Other1OutlineIcon from '@iconify-react/basil/other-1-outline';
import HealthIcon from '@iconify-react/ix/health';


function ExpenseItem({expense, onDeleteExpense}){

    const bill =  <BillsOutlineIcon height='1.3em' />;
    const cart =  <CartIcon height='1.3em' />;
    const transport =  <PetrolPumpIcon height='1.3em' />;
    const food =  <FluentFood24Filled height='1.3em' />;
    const entertainment =  <MovieLineIcon height='1.3em' />;
    const education =  <Education16Icon height='1.3em' />;
    const health = <HealthIcon height="1.3em" />
    const other = <Other1OutlineIcon height='1.3em' />

    let icon;
    let color;

    switch(expense.category){
        case "Food":
            icon = food;
            color = "food";
            break;

        case "Entertainment":
            icon = entertainment;
            color = "entertain";
            break;

        case "Transport":
            icon = transport;
            color = "transport";
            break;

        case "Utilities":
            icon = bill;
            color = "utilities"
            break;

        case "Shopping":
            icon = cart;
            color = "shopping";
            break;

        case "Education":
            icon = education;
            color = "education";
            break;

        case "Health":
            icon = health;
            color = "health";
            break;
        
        default:
            icon = other;
            color = "others"
            break;
    }

    

    return(
        <div className='expense-item'>
            <div className='left-item'>
              <div className={`expense-box ${color}`}>{icon}</div>
              <div>
                <p className='expense-title'>{expense.description}</p>
                <p>{expense.category}</p>
              </div>
            </div>
            <div className='right-item'>
              <div>
                <p className='price'>${expense.price}</p>
                <p className='date'>{expense.date.toDateString()}</p>
              </div>
              <div className='delete-icon' onClick={()=> onDeleteExpense(expense.id)} > <DeleteOutlineRoundedIcon height="1.5em" style={{ color: '#f00' }} /> </div>
            </div>
          </div>
    )
}

export default ExpenseItem;


function FluentFood24Filled(props) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" {...props}>{/* Icon from Fluent UI System Icons by Microsoft Corporation - https://github.com/microsoft/fluentui-system-icons/blob/main/LICENSE */}<path fill="currentColor" d="M3.743 2.816A.88.88 0 0 1 5.5 2.88v4.494a.625.625 0 1 0 1.25 0V2.75a.75.75 0 0 1 1.5 0v4.624a.625.625 0 1 0 1.25 0V2.88a.88.88 0 0 1 1.757-.064C11.3 3.428 11.5 6.37 11.5 8c0 1.35-.67 2.544-1.692 3.267c-.216.153-.268.315-.263.397c.123 1.878.455 7.018.455 7.833a2.5 2.5 0 0 1-5 0c0-.816.332-5.955.455-7.833c.005-.082-.047-.244-.263-.397A4 4 0 0 1 3.5 8c0-1.63.2-4.572.243-5.184M13 7.75A5.75 5.75 0 0 1 18.75 2a.75.75 0 0 1 .75.75v8.5c0 .318.106 1.895.225 3.642l.005.083c.13 1.908.27 3.983.27 4.522a2.5 2.5 0 0 1-5 0c0-.514.128-2.611.252-4.534c.062-.971.125-1.912.172-2.61l.023-.353h-.697A1.75 1.75 0 0 1 13 10.25z" /></svg>
  )
}