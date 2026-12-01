import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { consultarPrecios } from '../services/coinGecko';
import type { Criptomoneda, Moneda } from '../services/coinGecko';
import MensajeEstado from '../components/MensajeEstado';
import type { EstadoConsulta } from '../components/MensajeEstado';
import { obtenerMensajeError } from '../utils/manejoErrores';
import { useFavoritosStore } from '../stores/favoritosStore';

export default function PaginaDetalle() {
  const { id } = useParams();
  const [parametros] = useSearchParams();

  const moneda: Moneda =
    parametros.get('moneda') === 'eur' ? 'eur' : 'usd';

  const [criptomoneda, setCriptomoneda] =
    useState<Criptomoneda | null>(null);

  const [estado, setEstado] =
    useState<EstadoConsulta>('cargando');

  const [mensaje, setMensaje] = useState('');
  const [intento, setIntento] = useState(0);

  const favorita = useFavoritosStore(
    (estado) => estado.favoritos.includes(id ?? '')
  );

  const alternarFavorito = useFavoritosStore(
    (estado) => estado.alternarFavorito
  );

  useEffect(() => {
    let activo = true;

    async function cargarDetalle() {
      setEstado('cargando');
      setCriptomoneda(null);
      setMensaje('');

      try {
        const datos = await consultarPrecios(moneda);

        if (!activo) return;

        const resultado = datos.find(
          (cripto) => cripto.id === id
        );

        if (resultado) {
          setCriptomoneda(resultado);
          setEstado('exito');
        } else {
          setEstado('vacio');
        }
      } catch (error) {
        if (!activo) return;

        setMensaje(obtenerMensajeError(error));
        setEstado('error');
      }
    }

    void cargarDetalle();

    return () => {
      activo = false;
    };
  }, [id, moneda, intento]);

  return (
    <main className="pagina-detalle">
      <Link className="enlace-volver" to="/">
        ← Volver a la página principal
      </Link>

      <h1>Detalle de criptomoneda</h1>

      <MensajeEstado
        estado={estado}
        mensaje={mensaje}
        onReintentar={() =>
          setIntento((anterior) => anterior + 1)
        }
      />

      {criptomoneda && estado === 'exito' && (
        <article className="tarjeta-detalle">
          <h2>{criptomoneda.nombre}</h2>

          <p>Símbolo: {criptomoneda.simbolo}</p>

          <p className="precio">
            {new Intl.NumberFormat('es-AR', {
              style: 'currency',
              currency: moneda.toUpperCase(),
            }).format(criptomoneda.precio)}
          </p>

          <p>Identificador: {criptomoneda.id}</p>

          <p>
            Moneda de cotización: {moneda.toUpperCase()}
          </p>

          <p>Fuente de información: CoinGecko.</p>

          <button
            type="button"
            aria-pressed={favorita}
            onClick={() =>
              alternarFavorito(criptomoneda.id)
            }
          >
            {favorita
              ? 'Quitar de favoritos'
              : 'Agregar a favoritos'}
          </button>
        </article>
      )}
    </main>
  );
}
