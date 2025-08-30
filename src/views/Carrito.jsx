import { useContext } from "react";
import { PizzasContext } from "../context/PizzasContext";

export default function Carrito() {
  // Nos conectamos al contexto para obtener todo lo que necesitamos
  const { cart, increment, decrement, total } = useContext(PizzasContext);

  return (
    <div className="cart-container">
      <h2>Detalles del pedido:</h2>
      {cart.length === 0 ? (
        <p>Tu carrito está vacío.</p>
      ) : (
        <div className="cart-details">
          {cart.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-info">
                <img src={item.img} alt={item.name} />
                <h4>{item.name}</h4>
              </div>
              <div className="cart-item-controls">
                <h4>${(item.price * item.count).toLocaleString("es-CL")}</h4>
                <button onClick={() => decrement(item.id)}>-</button>
                <span>{item.count}</span>
                <button onClick={() => increment(item.id)}>+</button>
              </div>
            </div>
          ))}
          <h3 className="cart-total">Total: ${total.toLocaleString("es-CL")}</h3>
          <button className="btn-pay">Ir a Pagar</button>
        </div>
      )}
    </div>
  );
}