
export type Moneda = 'usd' | 'eur';

export interface Criptomoneda {
  id: string;
  nombre: string;
  simbolo: string;
  precio: number;
  moneda: Moneda;
}

export const criptomonedas = [
  { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC' },
  { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH' },
  { id: 'solana', nombre: 'Solana', simbolo: 'SOL' },
];

export async function consultarPrecios(
  moneda: Moneda = 'usd'
): Promise<Criptomoneda[]> {
  const url =
    `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=${moneda}`;

  const respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error('No se pudieron consultar los precios.');
  }

  const datos: unknown = await respuesta.json();

  if (typeof datos !== 'object' || datos === null || Array.isArray(datos)) {
    throw new Error('La respuesta de la API no es válida.');
  }

  const registros = datos as Record<string, unknown>;

  const resultados: Criptomoneda[] = [];

  for (const cripto of criptomonedas) {
    const registro = registros[cripto.id];

    if (typeof registro !== 'object' || registro === null) {
      continue;
    }

    const precio = (registro as Record<string, unknown>)[moneda];

    if (typeof precio === 'number' && Number.isFinite(precio)) {
      resultados.push({
        ...cripto,
        precio,
        moneda,
      });
    }
  }

  return resultados;
}
