
import './App.css';
import NavBar from './components/NavBar';
import ProductList from './components/ProductList';
import CartSummary from './components/CartSummary';
import { useState } from 'react';


function App() { 
  const[Cart,setCart]=useState([]);
  return (
    <div className="App">
     <NavBar CartCount={Cart.length}/> 
     <ProductList Cart={Cart} setCart={setCart}/> 
     <CartSummary Cart={Cart} />
    </div>
  );
}

export default App;
