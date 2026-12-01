import { describe, it, expect, vi, afterEach } from 'vitest';
import { consultarPrecios } from '../services/coinGecko';

describe('Servicio CoinGecko', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('consulta y transforma correctamente los precios', async () => {
    const fetchSimulado = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 95000 },
        ethereum: { usd: 3200 },
        solana: { usd: 150 },
      }),
    });

    vi.stubGlobal('fetch', fetchSimulado);

    const resultados = await consultarPrecios('usd');

    expect(resultados).toHaveLength(3);

    expect(resultados[0]).toEqual({
      id: 'bitcoin',
      nombre: 'Bitcoin',
      simbolo: 'BTC',
      precio: 95000,
      moneda: 'usd',
    });

    expect(fetchSimulado).toHaveBeenCalledTimes(1);
  });

  it('genera un error cuando la respuesta HTTP es incorrecta', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      })
    );

    await expect(consultarPrecios('usd')).rejects.toThrow(
      'No se pudieron consultar los precios.'
    );
  });

  it('excluye los precios invalidos', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 95000 },
          ethereum: { usd: 'incorrecto' },
          solana: { usd: null },
        }),
      })
    );

    const resultados = await consultarPrecios('usd');

    expect(resultados).toHaveLength(1);
    expect(resultados[0].id).toBe('bitcoin');
  });
});
