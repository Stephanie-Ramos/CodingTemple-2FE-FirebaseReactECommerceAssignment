import { useEffect, useState } from "react";

import { getOrder } from "../firebase/orderService";
import type { Order } from "../types/Order";

import { Link, useParams } from "react-router-dom";

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const loadOrder = async () => {
      if (!id) return;

      const data = await getOrder(id);

      setOrder(data);
    };

    loadOrder();
  }, [id]);

  if (!order) {
    return <p className="container mt-4">Loading...</p>;
  }

  return (
    <div className="container mt-4">
      <h2 className="text-dark">Order Details</h2>

      <p>
        <strong>Order ID:</strong> {order.id}
      </p>

      <p>
        <strong>Date:</strong>{" "}
        {order.createdAt.toDate().toLocaleString()}
      </p>

      <hr />

      {order.products.map((product) => (
        <div
          key={product.id}
          className="mb-4"
        >
          <h5>{product.title}</h5>

          <p>Price: ${product.price}</p>

          <p>Quantity: {product.quantity}</p>

          <p>
            Subtotal: $
            {(product.price * product.quantity).toFixed(2)}
          </p>

          <hr />
        </div>
      ))}

      <h4>
        Total: ${order.totalPrice.toFixed(2)}
      </h4>

      <Link
        to="/orders"
        className="btn btn-primary mt-3"
      >
        Back to Order History
      </Link>

    </div>
  );
}

export default OrderDetails;