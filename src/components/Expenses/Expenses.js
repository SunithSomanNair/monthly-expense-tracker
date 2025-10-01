import React, { useState } from 'react';
import ExpensesFilter from "./ExpensesFilter";
import Card from "../UI/Card";
import './Expenses.css';
import ExpensesList from './ExpensesList';
import ExpensesChart from './ExpensesChart';

function Expenses(props) {
    const [filteredYear, setFilteredYear] = useState('all');

    const filterChangeHandler = selectedYear => {
        setFilteredYear(selectedYear);
    };

    const filteredExpenses = props.items.filter((expense) => {
        if (filteredYear === 'all') {
            return true;
        }
        return expense.date.getFullYear().toString() === filteredYear;
    });

    const deleteExpenseHandler = (expenseId) => {
        if (props.onDeleteExpense) {
            props.onDeleteExpense(expenseId);
        }
    };

    const isFiltered = filteredYear !== 'all';

    return (
        <div>
            <Card className="expenses">
                <ExpensesFilter selected={filteredYear} onChangeFilter={filterChangeHandler} />
                <ExpensesChart expenses={filteredExpenses} />
                <ExpensesList 
                    items={filteredExpenses} 
                    onDeleteExpense={deleteExpenseHandler}
                    isFiltered={isFiltered}
                />
            </Card>
        </div>)
}

export default Expenses;