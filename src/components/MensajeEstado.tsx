
export type EstadoConsulta =
  | 'inicial'
  | 'cargando'
  | 'exito'
  | 'vacio'
  | 'error';

interface MensajeProps {
  estado: EstadoConsulta;
  mensaje?: string;
  onReintentar: () => void;
}

export default function MensajeEstado({
  estado,
  mensaje,
  onReintentar,
}: MensajeProps) {
  switch (estado) {
    case 'inicial':
      return (
        <p className="mensaje-inicial" role="status">
          Realizá una consulta para conocer los precios.
        </p>
      );

    case 'cargando':
      return (
        <p className="mensaje-cargando" role="status">
          Consultando precios de criptomonedas...
        </p>
      );

    case 'exito':
      return (
        <p className="mensaje-exito" role="status">
          Consulta realizada correctamente.
        </p>
      );

    case 'vacio':
      return (
        <p className="mensaje-vacio" role="status">
          No se encontraron criptomonedas.
        </p>
      );

    case 'error':
      return (
        <div className="mensaje-error">
          <p role="alert">
            {mensaje || 'No se pudieron consultar los precios.'}
          </p>

          <button
            type="button"
            onClick={onReintentar}
          >
            Volver a intentar
          </button>
        </div>
      );

    default:
      return null;
  }
}
