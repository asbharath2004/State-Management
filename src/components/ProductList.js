import React from 'react'

const ProductList = ({Cart, setCart}) => { 
    const addItem=(price)=>{
        setCart([...Cart, price]);
    }
  return (
    <div>
     
        <button onClick={() =>addItem(100)}>Add $100</button>
         <button onClick={() =>addItem(200)}>Add $200</button>
    </div>
  )
}

export default ProductList
