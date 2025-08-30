import { createContext, useState, useEffect } from "react";

export const PizzasContext = createContext();

export default function PizzasProvider({ children }) {
  const [pizzas, setPizzas] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const getPizzas = async () => {
      const res = await fetch("/pizzas.json");
      const data = await res.json();
      setPizzas(data);
    };
    getPizzas();
  }, []);

  const addToCart = (pizza) => {
    const existingItemIndex = cart.findIndex((item) => item.id === pizza.id);

    if (existingItemIndex !== -1) {
      const newCart = [...cart];
      newCart[existingItemIndex].count++;
      setCart(newCart);
    } else {
      setCart([...cart, { ...pizza, count: 1 }]);
    }
  };

  // NUEVO: Función para incrementar la cantidad
  const increment = (itemId) => {
    const newCart = cart.map((item) => {
      if (item.id === itemId) {
        return { ...item, count: item.count + 1 };
      }
      return item;
    });
    setCart(newCart);
  };

  // NUEVO: Función para decrementar la cantidad
  const decrement = (itemId) => {
    const newCart = cart.map((item) => {
      if (item.id === itemId && item.count > 0) {
        return { ...item, count: item.count - 1 };
      }
      return item;
    }).filter(item => item.count > 0); // Elimina el item si su cantidad llega a 0
    setCart(newCart);
  };

  const total = cart.reduce((acc, item) => acc + item.price * item.count, 0);

  const globalState = {
    pizzas,
    cart,
    addToCart,
    total,
    increment, // NUEVO: Exportamos la función
    decrement, // NUEVO: Exportamos la función
  };

  return (
    <PizzasContext.Provider value={globalState}>
      {children}
    </PizzasContext.Provider>
  );
}