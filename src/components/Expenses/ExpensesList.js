import React from "react";

import ExpenseItem from "./ExpenseItem";
import './ExpensesList.css';

const ExpensesList = (props) => {
    if (props.items.length === 0) {
        if (props.isFiltered) {
            return <h2 className="expenses-list__fallback">No expenses for selected period</h2>;
        } else {
            return <h2 className="expenses-list__fallback">No expenses recorded yet!</h2>;
        }
    }

    const deleteExpenseHandler = (expenseId) => {
        if (props.onDeleteExpense) {
            props.onDeleteExpense(expenseId);
        }
    };

    return (
        <ul className="expenses-list">
            {
                props.items.map((expense) => (
                    <ExpenseItem
                        key={expense.id}
                        id={expense.id}
                        title={expense.title}
                        amount={expense.amount}
                        date={expense.date}
                        onDelete={deleteExpenseHandler}
                    />
                ))
            }
        </ul>
    )
};

export default ExpensesList;