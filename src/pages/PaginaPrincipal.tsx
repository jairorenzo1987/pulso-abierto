import { useState } from 'react';
import FormularioConsulta from '../components/FormularioConsulta';
import ListaCriptomonedas from '../components/ListaCriptomonedas';
import MensajeEstado from '../components/MensajeEstado';
import type { EstadoConsulta } from '../components/MensajeEstado';
import { consultarPrecios } from '../services/coinGecko';
import type { Criptomoneda, Moneda } from '../services/coinGecko';
import { obtenerMensajeError } from '../utils/manejoErrores';
import { useFavoritosStore } from '../stores/favoritosStore';
import { filtrarCriptomonedas } from '../utils/filtrarCriptomonedas';

export default function PaginaPrincipal() {
  const [resultados, setResultados] = useState<Criptomoneda[]>([]);
  const [estado, setEstado] = useState<EstadoConsulta>('inicial');
  const [mensaje, setMensaje] = useState('');
  const [busqueda, setBusqueda] = useState('');
  const [moneda, setMoneda] = useState<Moneda>('usd');
  const [soloFavoritos, setSoloFavoritos] = useState(false);

  const favoritos = useFavoritosStore((estado) => estado.favoritos);
  const cambiarFavorito = useFavoritosStore(
    (estado) => estado.alternarFavorito
  );

  async function realizarConsulta(
    texto: string,
    monedaSeleccionada: Moneda
  ) {
    if (estado === 'cargando') return;

    setBusqueda(texto);
    setMoneda(monedaSeleccionada);
    setEstado('cargando');
    setMensaje('');
    setResultados([]);

    try {
      const datos = await consultarPrecios(monedaSeleccionada);

      setResultados(datos);
      setEstado(datos.length > 0 ? 'exito' : 'vacio');
    } catch (error) {
      setMensaje(obtenerMensajeError(error));
      setEstado('error');
    }
  }

  const resultadosFiltrados = filtrarCriptomonedas(
    resultados,
    busqueda,
    soloFavoritos,
    favoritos
  );

  const estadoVisible =
    estado === 'exito' && resultadosFiltrados.length === 0
      ? 'vacio'
      : estado;

  return (
    <main className="pagina-principal">
      <h1>Monitor de criptomonedas</h1>

      <p>
        Consultá los precios actualizados de Bitcoin,
        Ethereum y Solana.
      </p>

      <FormularioConsulta
        cargando={estado === 'cargando'}
        onConsultar={realizarConsulta}
      />

      <section className="filtros">
        <label>
          <input
            type="checkbox"
            checked={soloFavoritos}
            onChange={(evento) =>
              setSoloFavoritos(evento.target.checked)
            }
          />
          Mostrar solamente favoritos
        </label>

        <p>Mis favoritos: {favoritos.length}</p>
      </section>

      <MensajeEstado
        estado={estadoVisible}
        mensaje={mensaje}
        onReintentar={() =>
          realizarConsulta(busqueda, moneda)
        }
      />

      {estadoVisible === 'exito' && (
        <ListaCriptomonedas
          criptomonedas={resultadosFiltrados}
          favoritos={favoritos}
          onCambiarFavorito={cambiarFavorito}
        />
      )}
    </main>
  );
}