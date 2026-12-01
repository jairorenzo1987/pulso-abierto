export function obtenerMensajeError(error: unknown): string {
  if (error instanceof TypeError) {
    return 'No se pudieron obtener los precios. Verificá tu conexión a Internet y volvé a intentar.';
  }

  return 'Ocurrió un error al consultar los precios. Volvé a intentar.';
}