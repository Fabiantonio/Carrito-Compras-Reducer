import { Header } from "./Components/Header.tsx";
import { Cloth } from "./Components/Cloth.tsx";
import { useEffect, useReducer } from "react";
import { cartReducer, initalState } from "./reducers/cart-reducer.ts";

function App() {
  const [state, dispatch] = useReducer(cartReducer, initalState);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(state.cart));
  }, [state.cart]);

  return (
    <div className="app">
      <Header cart={state.cart} dispatch={dispatch} />

      <main className="app-main">
        <div className="main-content">
          <div className="container">
            <h2 className="section-title">Nuestra Colección</h2>
            <div className="grid grid-products product-grid">
              {state.data.map((product) => (
                <Cloth key={product.id} cloth={product} dispatch={dispatch} />
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-text">
            STORE - Todos los derechos reservados © 2024
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
