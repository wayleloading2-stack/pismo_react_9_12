import "./App.css";
import { Route, Routes, Link } from "react-router-dom";
import ProductList from "./components/ProductList";
import About from "./components/About";
import ProductPage from "./components/ProductPage";
import { useEffect, useState } from "react";
import Cart from "./components/Cart";
import Auth from "./components/Auth";
import Reg from "./components/Reg";
import AddProduct from "./components/AddProduct";

function App() {
  const [cart, setCart] = useState([]);

  const savePhones = JSON.parse(localStorage.getItem("cart")) || [];

  const addToCart = (phone) => {
    setCart([...cart, phone]);
    console.log(cart);
  };

  useEffect(() => {
    if (cart.length > 0) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart]);
  return (
    <div className="App">
      <header>
        <div className="logo"></div>
        <div className="navigation">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="#">Contacts</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/reg">Reg</Link>
          <Link to="/auth">Auth</Link>
          <Link to="/addproduct">Добавление товара</Link>
        </div>
        <div className="btns_header"></div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<ProductList addToCart={addToCart} />} />
          <Route path="/about" element={<About />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/cart" element={<Cart cart={savePhones} />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/reg" element={<Reg />} />
          <Route path="/addproduct" element={<AddProduct />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
