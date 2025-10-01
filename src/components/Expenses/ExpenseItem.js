import Card from '../UI/Card';
import ExpenseDate from './ExpenseDate';
import './ExpenseItem.css';

import React from 'react';

function ExpenseItem(props) {
    const deleteHandler = () => {
        if (props.onDelete) {
            props.onDelete(props.id);
        }
    };

    return (
        <li>
            <Card className='expense-item'>
                <ExpenseDate date={props.date} />
                <div className='expense-item__main-content'>
                    <div className='expense-item__description'>
                        <h2>{props.title}</h2>
                        <div className='expense-item__price'>£{props.amount}</div>
                    </div>
                    <div className="expense-item__actions">
                        <button className="expense-item__btn expense-item__btn--delete" onClick={deleteHandler}>
                           Delete
                        </button>
                    </div>
                </div>
            </Card>
        </li>
    );
}

export default ExpenseItem;