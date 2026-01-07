import React from 'react'

export const Product = ({ count, setCount }) => {
  return (
    <div>
      <h2>Product</h2>

      <button onClick={() => setCount(count + 1)}>Add to Cart</button>
    </div>
  )
}
