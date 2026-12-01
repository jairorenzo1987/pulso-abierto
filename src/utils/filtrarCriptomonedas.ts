import type { Criptomoneda } from '../services/coinGecko';

export function filtrarCriptomonedas(
  resultados: Criptomoneda[],
  busqueda: string,
  soloFavoritos: boolean,
  favoritos: string[]
): Criptomoneda[] {
  const texto = busqueda.toLowerCase();

  return resultados.filter((cripto) => {
    const coincide =
      cripto.nombre.toLowerCase().includes(texto) ||
      cripto.simbolo.toLowerCase().includes(texto);

    const cumpleFavorito =
      !soloFavoritos || favoritos.includes(cripto.id);

    return coincide && cumpleFavorito;
  });
}