import { useState } from "react";
import "./App.css";

import mobile from "./assets/mobile.jpg";
import laptop from "./assets/laptop.jpg";
import headphone from "./assets/headphones.jpg";
import smartwatch from "./assets/watch.webp";
import camera from "./assets/camera.webp";
import shoes from "./assets/shoes.jpg";
import tshirt from "./assets/Tshirt.jpg";
import speaker from "./assets/speaker.webp";
import tablet from "./assets/table.webp";

function App() {
  const products = [
    { id: 1, name: "iPhone 15", price: 79999, image: mobile },
    { id: 2, name: "Dell Laptop", price: 62999, image: laptop },
    { id: 3, name: "Headphones", price: 2999, image: headphone },
    { id: 4, name: "Smart Watch", price: 4999, image: smartwatch },
    { id: 5, name: "Camera", price: 35999, image: camera },
    { id: 6, name: "Shoes", price: 2499, image: shoes },
    { id: 7, name: "T-Shirt", price: 799, image: tshirt },
    { id: 8, name: "Speaker", price: 3499, image: speaker },
    { id: 9, name: "Tablet", price: 28999, image: tablet },
  ];

  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    const item = cart.find((i) => i.id === product.id);

    if (item) {
      setCart(
        cart.map((i) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    const item = cart.find((i) => i.id === id);

    if (item.quantity === 1) {
      setCart(cart.filter((i) => i.id !== id));
    } else {
      setCart(
        cart.map((i) =>
          i.id === id
            ? { ...i, quantity: i.quantity - 1 }
            : i
        )
      );
    }
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container">
      <h1>🛒 E-Commerce Store</h1>

      <div className="products">
        {products.map((product) => (
          <div className="card" key={product.id}>
            <img src={product.image} alt={product.name} />
            <h2>{product.name}</h2>
            <p>₹{product.price}</p>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <hr />

      <h2>Shopping Cart</h2>

      {cart.length === 0 ? (
        <p>Cart is Empty</p>
      ) : (
        cart.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              margin: "10px 0",
              padding: "10px",
              border: "1px solid #ddd",
            }}
          >
            <div>
              <b>{item.name}</b>
              <br />
              ₹{item.price} × {item.quantity}
            </div>

            <button onClick={() => removeFromCart(item.id)}>
              Remove
            </button>
          </div>
        ))
      )}

      <h2>Total: ₹{total}</h2>
    </div>
  );
}

export default App;