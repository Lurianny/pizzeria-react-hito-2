import { useContext } from "react";
import { useParams } from "react-router-dom"; // 1. Importamos useParams
import { PizzasContext } from "../context/PizzasContext";

export default function Pizza() {
  // 2. Obtenemos el "id" de los parámetros de la URL
  const { id } = useParams();
  
  // 3. Obtenemos la lista de pizzas y la función para añadir al carrito
  const { pizzas, addToCart } = useContext(PizzasContext);

  // 4. Buscamos la pizza específica que coincida con el id de la URL
  const pizzaDetail = pizzas.find((pizza) => pizza.id === id);

  // 5. Si la pizza aún no se ha cargado, mostramos un mensaje
  if (!pizzaDetail) {
    return <div>Cargando...</div>;
  }

  const { name, desc, img, ingredients, price } = pizzaDetail;

  return (
    <div className="pizza-detail-container">
      <div className="pizza-detail-card">
        <img src={img} alt={name} />
        <div className="pizza-detail-info">
          <h1>{name}</h1>
          <p>{desc}</p>
          <h4>Ingredientes:</h4>
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={index}>🍕 {ingredient}</li>
            ))}
          </ul>
          <div className="pizza-detail-footer">
            <h2>Precio: ${price.toLocaleString("es-CL")}</h2>
            <button className="btn-add" onClick={() => addToCart(pizzaDetail)}>
              Añadir 🛒
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}