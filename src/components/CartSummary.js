import React from 'react'

const CartSummary = ({Cart }) => { 
    // calculate the total price of items in the cart 
    // reduce()-add all the items price together 
    // sum-total value
    // price - current product price 
    // total - is final amount 
    // 0 - Initial value of total
    const total=Cart.reduce((sum, itemPrice) => sum + itemPrice, 0);
  return (
    <div>
      <h3>Total Amount:{total}</h3>
    </div>
  )
}

export default CartSummary
