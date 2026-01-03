import React from 'react'

export const TransactionList = ({ transactions, onDelete }) => {
  return (
    <div>
        <h3>History</h3>
        <ul className='list'>
          {transactions.map(trans => (
             <li key={trans.id} className={trans.amount < 0 ? 'minus' : 'plus'}>
             {trans.text} <span>{trans.amount < 0 ? '-' : '+'}${Math.abs(trans.amount)}</span>
           </li>))}
        </ul>
    </div>
  )
}
