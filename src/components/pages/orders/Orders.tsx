import { useEffect, useState } from "react";
import "./Orders.scss";
import { INewtask } from "../admin/Admin";

const Orders = () => {
  const [orders, setOrders] = useState<INewtask[]>([]);

  useEffect(() => {
    const data: INewtask[] = JSON.parse(localStorage.getItem("orders") || "[]");
    setOrders(data);
  }, []);

  const deleteOrder = (id: string) => {
    const saved = JSON.parse(localStorage.getItem("orders") || "[]");
    const filtered = saved.filter((el: any) => el._id !== id);
    localStorage.setItem("orders", JSON.stringify(filtered));
    setOrders(filtered);
  };

  const increaseQuantity = (_id: string) => {
    const updated = orders.map((el) => {
      if (el._id === _id) return { ...el, quantity: el.quantity + 1 };
      return el;
    });
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  const decreaseQuantity = (_id: string) => {
    const updated = orders.map((el) => {
      if (el._id === _id && el.quantity > 1)
        return { ...el, quantity: el.quantity - 1 };
      return el;
    });
    setOrders(updated);
    localStorage.setItem("orders", JSON.stringify(updated));
  };

  return (
    <div id="orders">
      <div className="container">
        <h1>MY ORDERS</h1>
        <div className="orders">
          {orders?.map((order) => (
            <div key={order._id!} className="orders--nav">
              <img src={order.url} alt={order.name} />
              <div className="orders--nav__card">
                <h2>{order.name}</h2>
                <h3>{order.number}$</h3>
              </div>
              <div className="orders--nav__price">
                <h2 onClick={() => deleteOrder(order._id!)}>delete order</h2>
                <div className="orders--nav__price--quantity">
                  <button onClick={() => decreaseQuantity(order._id!)}>
                    -
                  </button>
                  <h1>{order.quantity}</h1>
                  <button onClick={() => increaseQuantity(order._id!)}>
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
