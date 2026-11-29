export async function api(ruta, opciones = {}) {
  const { token, ...config } = opciones;

  const respuesta = await fetch(`/api${ruta}`, {
    ...config,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...config.headers
    }
  });

  const datos = await respuesta.json().catch(() => ({}));

  if (!respuesta.ok) {
    const error = new Error(
      datos.mensaje || datos.error || "No se pudo realizar la operacion"
    );
    error.status = respuesta.status;
    throw error;
  }

  return datos;
}
