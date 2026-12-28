const CLAVE = 'bs-v2-carrito'

export function cargarCarrito() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) ?? []
  } catch {
    return []
  }
}

export function guardarCarrito(carrito) {
  localStorage.setItem(CLAVE, JSON.stringify(carrito))
}