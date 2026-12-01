
import { Link } from 'react-router-dom';
import type { Criptomoneda } from '../services/coinGecko';

interface TarjetaProps {
  criptomoneda: Criptomoneda;
  favorita: boolean;
  onCambiarFavorito: (id: string) => void;
}

export default function TarjetaCriptomoneda({
  criptomoneda,
  favorita,
  onCambiarFavorito,
}: TarjetaProps) {
  const precioFormateado = new Intl.NumberFormat('es-AR', {
    style: 'currency',
    currency: criptomoneda.moneda.toUpperCase(),
  }).format(criptomoneda.precio);

  return (
    <article className="tarjeta">
      <h3>{criptomoneda.nombre}</h3>

      <p className="simbolo">
        {criptomoneda.simbolo}
      </p>

      <p className="precio">
        {precioFormateado}
      </p>

      <p>
        Moneda: {criptomoneda.moneda.toUpperCase()}
      </p>

      <button
        type="button"
        aria-pressed={favorita}
        onClick={() => onCambiarFavorito(criptomoneda.id)}
      >
        {favorita ? '★ Quitar de favoritos' : '☆ Agregar a favoritos'}
      </button>

      <Link
        className="enlace-detalle"
        to={`/criptomonedas/${criptomoneda.id}?moneda=${criptomoneda.moneda}`}
      >
        Ver detalle
      </Link>
    </article>
  );
}
