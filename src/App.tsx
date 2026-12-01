
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
} from 'react-router-dom';

import PaginaPrincipal from './pages/PaginaPrincipal';
import PaginaDetalle from './pages/PaginaDetalle';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <header className="encabezado">
        <div className="identidad">
          <h2>Pulso Abierto</h2>
          <p>Información financiera y criptomonedas</p>
        </div>

        <nav aria-label="Navegación principal">
          <Link to="/">Inicio</Link>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<PaginaPrincipal />} />

        <Route
          path="/criptomonedas/:id"
          element={<PaginaDetalle />}
        />

        <Route
          path="*"
          element={
            <main className="pagina-no-encontrada">
              <h1>Página no encontrada</h1>
              <p>La dirección solicitada no existe.</p>
              <Link to="/">Volver al inicio</Link>
            </main>
          }
        />
      </Routes>

      <footer className="pie-pagina">
        <p>Pulso Abierto — 2026</p>
        <p>Fuente de información: CoinGecko.</p>
        <p>Proyecto académico — Programación Web.</p>
      </footer>
    </BrowserRouter>
  );
}
