import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";
import "./App.css";
import Products from "./components/Products";
import Cart from "./components/Cart";
import OrderModal from "./components/Modal";

function App() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);

  // const products = Array.from({ length: 30 }, (_, i) => ({
  //   id: i + 1,
  //   name: `Product ${i + 1}`,
  //   price: 10,
  // }));

  useEffect(() => {
    // Fetch Products
    axios
      .get("http://localhost:3000/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
    // Fetch Orders
    // axios
    //   .get("http://localhost:3000/orders")
    //   .then((res) => setOrders(res.data))
    //   .catch((err) => console.error(err));
  }, []);

  function addToCart(id) {
    setOrders((prevCart) => {
      const existing = prevCart.find((product) => product.id === id);

      if (existing) {
        // increment quantity
        return prevCart.map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }

      const product = products.find((product) => product.id === id);

      return [...prevCart, { ...product, quantity: 1 }];
    });
  }

  // function incrementQty(id) {
  //   setOrders((prevCart) => {
  //     return prevCart.map((item) =>
  //       item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
  //     );
  //   });
  // }

  function decrementQty(id) {
    setOrders((prevCart) => {
      return prevCart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0);
    });
  }

  return (
    <div className="pos-wrapper">
      <div className="pos-header">KOT</div>
      <div className="pos-body">
        <Products products={products} onAdd={addToCart} />
        <Cart
          orders={orders}
          onIncrement={addToCart}
          onDecrement={decrementQty}
          onSave={() => setShowModal(true)}
        />

        {showModal && (
          <OrderModal orders={orders} onClose={() => setShowModal(false)} />
        )}
      </div>
    </div>
  );
}

export default App;
