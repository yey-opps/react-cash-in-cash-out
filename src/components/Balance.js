import React from 'react';

export const Balance = ({ transactions }) => {
  const balance = transactions.reduce((acc, transaction) => acc + transaction.amount, 0).toFixed(2);

  return (
    <>
      <h4>YOUR BALANCE</h4>
      <h1 id='balance'>{`$${balance}`}</h1>
    </>
  );
};
