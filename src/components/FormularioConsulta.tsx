
import { useState } from 'react';
import type { FormEvent } from 'react';
import { z } from 'zod';
import type { Moneda } from '../services/coinGecko';

const esquemaConsulta = z.object({
  busqueda: z.string().trim().max(50, {
    message: 'La búsqueda no puede superar los 50 caracteres.',
  }),
  moneda: z.enum(['usd', 'eur']),
});

interface FormularioProps {
  cargando: boolean;
  onConsultar: (busqueda: string, moneda: Moneda) => void;
}

export default function FormularioConsulta({
  cargando,
  onConsultar,
}: FormularioProps) {
  const [busqueda, setBusqueda] = useState('');
  const [moneda, setMoneda] = useState<Moneda>('usd');
  const [error, setError] = useState('');

  function manejarEnvio(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    const resultado = esquemaConsulta.safeParse({
      busqueda,
      moneda,
    });

    if (!resultado.success) {
      setError(
        resultado.error.issues[0]?.message ??
          'Revisá los datos ingresados.'
      );
      return;
    }

    setError('');

    onConsultar(
      resultado.data.busqueda,
      resultado.data.moneda
    );
  }

  return (
    <section className="seccion-consulta">
      <h2>Consultar criptomonedas</h2>

      <form onSubmit={manejarEnvio} noValidate>
        <div className="campo">
          <label htmlFor="busqueda">
            Buscar criptomoneda
          </label>

          <input
            id="busqueda"
            type="text"
            value={busqueda}
            onChange={(evento) =>
              setBusqueda(evento.target.value)
            }
            placeholder="Ejemplo: Bitcoin"
            aria-invalid={Boolean(error)}
            aria-describedby="ayuda-busqueda"
            disabled={cargando}
          />

          <small id="ayuda-busqueda">
            Dejá el campo vacío para consultar todas.
          </small>
        </div>

        <div className="campo">
          <label htmlFor="moneda">
            Moneda de cotización
          </label>

          <select
            id="moneda"
            value={moneda}
            onChange={(evento) =>
              setMoneda(evento.target.value as Moneda)
            }
            disabled={cargando}
          >
            <option value="usd">Dólares (USD)</option>
            <option value="eur">Euros (EUR)</option>
          </select>
        </div>

        {error && (
          <p className="mensaje-error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" disabled={cargando}>
          {cargando ? 'Consultando...' : 'Consultar precios'}
        </button>
      </form>
    </section>
  );
}
