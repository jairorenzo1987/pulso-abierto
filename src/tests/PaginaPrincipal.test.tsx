import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import PaginaPrincipal from '../pages/PaginaPrincipal';
import { consultarPrecios } from '../services/coinGecko';
import { useFavoritosStore } from '../stores/favoritosStore';
import type { Criptomoneda } from '../services/coinGecko';

vi.mock('../services/coinGecko', () => ({
  consultarPrecios: vi.fn(),
}));

const datos: Criptomoneda[] = [
  {
    id: 'bitcoin',
    nombre: 'Bitcoin',
    simbolo: 'BTC',
    precio: 95000,
    moneda: 'usd',
  },
];

function mostrarPagina() {
  return render(
    <MemoryRouter>
      <PaginaPrincipal />
    </MemoryRouter>
  );
}

describe('Pagina principal', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    useFavoritosStore.setState({ favoritos: [] });
    localStorage.clear();
  });

  it('permite marcar y desmarcar favoritos', async () => {
    vi.mocked(consultarPrecios).mockResolvedValue(datos);

    const usuario = userEvent.setup();

    mostrarPagina();

    await usuario.click(
      screen.getByRole('button', { name: /consultar precios/i })
    );

    await screen.findByRole('heading', { name: 'Bitcoin' });

    const boton = screen.getByRole('button', {
      pressed: false,
    });

    await usuario.click(boton);

    expect(screen.getByText('Mis favoritos: 1')).toBeInTheDocument();
    expect(boton).toHaveAttribute('aria-pressed', 'true');

    await usuario.click(boton);

    expect(screen.getByText('Mis favoritos: 0')).toBeInTheDocument();
    expect(boton).toHaveAttribute('aria-pressed', 'false');
  });

  it('muestra la carga y luego los resultados', async () => {
    let resolver!: (valor: Criptomoneda[]) => void;

    vi.mocked(consultarPrecios).mockImplementation(
      () => new Promise<Criptomoneda[]>((resolve) => {
        resolver = resolve;
      })
    );

    const usuario = userEvent.setup();

    mostrarPagina();

    await usuario.click(
      screen.getByRole('button', { name: /consultar precios/i })
    );

    expect(
      screen.getByRole('button', { name: /consultando|consultar precios/i })
    ).toBeDisabled();

    resolver(datos);

    expect(
      await screen.findByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument();
  });

  it('permite reintentar una consulta fallida', async () => {
    vi.mocked(consultarPrecios)
      .mockRejectedValueOnce(new Error('Error simulado'))
      .mockResolvedValueOnce(datos);

    const usuario = userEvent.setup();

    mostrarPagina();

    await usuario.click(
      screen.getByRole('button', { name: /consultar precios/i })
    );

    const reintentar = await screen.findByRole('button', {
      name: /volver a intentar/i,
    });

    await usuario.click(reintentar);

    expect(
      await screen.findByRole('heading', { name: 'Bitcoin' })
    ).toBeInTheDocument();

    expect(consultarPrecios).toHaveBeenCalledTimes(2);
  });
});
