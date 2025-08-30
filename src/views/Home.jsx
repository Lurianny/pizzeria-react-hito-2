import { useContext } from "react"; // 1. Importamos useContext
import { PizzasContext } from "../context/PizzasContext"; // 2. Importamos nuestro contexto

// 3. Importamos los componentes que creamos
import Header from "../components/Header";
import CardPizza from "../components/CardPizza";

export default function Home() {
  // 4. Nos conectamos al contexto para obtener la lista de pizzas
  const { pizzas } = useContext(PizzasContext);

  return (
    <>
      <Header />
      <main className="pizza-gallery">
        {/* 5. Mapeamos el array de pizzas para renderizar una Card por cada una */}
        {pizzas.map((pizza) => (
          <CardPizza key={pizza.id} pizza={pizza} />
        ))}
      </main>
    </>
  );
}