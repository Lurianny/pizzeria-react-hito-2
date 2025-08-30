import { useContext } from "react";
import { PizzasContext } from "../context/PizzasContext";
import { useNavigate } from "react-router-dom"; // 1. Importamos useNavigate

export default function CardPizza({ pizza }) {
  const { id, name, ingredients, price, img } = pizza;
  const { addToCart } = useContext(PizzasContext);

  const navigate = useNavigate(); // 2. Inicializamos la función de navegación

  return (
    <div className="card">
      <img src={img} alt={name} />
      <h2>{name}</h2>
      <div className="card-ingredients">
        <h4>Ingredientes:</h4>
        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>🍕 {ingredient}</li>
          ))}
        </ul>
      </div>
      <div className="card-footer">
        <h3>${price.toLocaleString("es-CL")}</h3>
        <div className="card-buttons">
          {/* 3. Añadimos el evento onClick que navega a la ruta de la pizza */}
          <button
            className="btn-details"
            onClick={() => navigate(`/pizza/${id}`)}
          >
            Ver Más 👀
          </button>
          <button className="btn-add" onClick={() => addToCart(pizza)}>
            Añadir 🛒
          </button>
        </div>
      </div>
    </div>
  );
}