import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getOrders } from "../firebase/orderService";
import type { Order } from "../types/Order";

function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  
  useEffect(() => {
    const loadOrders = async () => {
      const data = await getOrders();
      
      setOrders(data);
    };

    loadOrders();
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="text-dark">Order History</h2>

      {orders.length === 0 ? (
        <p>No previous orders.</p>
      ) : (
        orders.map((order) => (
          <div
            key={order.id}
            className="card mb-3 p-3"
          >
            <p>
              <strong>Order ID:</strong> {order.id}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {order.createdAt
                ?.toDate()
                .toLocaleString()}
            </p>

            <p>
              <strong>Total:</strong> $
              {order.totalPrice.toFixed(2)}
            </p>

            <Link
              className="btn btn-primary"
              to={`/orders/${order.id}`}
            >
              View Order
            </Link>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;