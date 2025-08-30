import { Link } from "react-router-dom";
import { useContext } from "react"; // 1. Importamos useContext
import { PizzasContext } from "../context/PizzasContext"; // 2. Importamos nuestro contexto

export default function Navbar() {
  // 3. Nos conectamos al contexto para obtener el total
  const { total } = useContext(PizzasContext);

  return (
    <nav>
      <Link to="/">🍕 Pizzería Mamma Mía!</Link>
      {/* 4. Mostramos el total del carrito, formateado */}
      <Link to="/carrito">
        🛒 Carrito: ${total.toLocaleString("es-CL")}
      </Link>
    </nav>
  );
}