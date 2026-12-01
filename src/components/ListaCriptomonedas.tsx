
import type { Criptomoneda } from '../services/coinGecko';
import TarjetaCriptomoneda from './TarjetaCriptomoneda';

interface ListaProps {
  criptomonedas: Criptomoneda[];
  favoritos: string[];
  onCambiarFavorito: (id: string) => void;
}

export default function ListaCriptomonedas({
  criptomonedas,
  favoritos,
  onCambiarFavorito,
}: ListaProps) {
  return (
    <section aria-labelledby="titulo-resultados">
      <h2 id="titulo-resultados">Resultados de la consulta</h2>

      <p>
        Cantidad de resultados: {criptomonedas.length}
      </p>

      <div className="lista-criptomonedas">
        {criptomonedas.map((cripto) => (
          <TarjetaCriptomoneda
            key={cripto.id}
            criptomoneda={cripto}
            favorita={favoritos.includes(cripto.id)}
            onCambiarFavorito={onCambiarFavorito}
          />
        ))}
      </div>
    </section>
  );
}
