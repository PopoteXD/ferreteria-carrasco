import { productosApiHabilitada, solicitar } from "./productosApi";

// Las ofertas viven en ms-productos, por eso comparten su variable VITE_API_BASE_URL.
export const ofertasApiHabilitada = productosApiHabilitada;

export function listarOfertasApi() {
  return solicitar("/api/v1/ofertas");
}

// Solo las ofertas activas y dentro de fecha. Es pública, para la tienda.
export function listarOfertasVigentesApi() {
  return solicitar("/api/v1/ofertas/vigentes");
}

export function crearOfertaApi(oferta) {
  return solicitar("/api/v1/ofertas", { method: "POST", body: JSON.stringify(oferta) });
}

export function actualizarOfertaApi(id, oferta) {
  return solicitar(`/api/v1/ofertas/${id}`, { method: "PUT", body: JSON.stringify(oferta) });
}

export function cambiarActivaOfertaApi(id, activa) {
  return solicitar(`/api/v1/ofertas/${id}/activa?valor=${activa}`, { method: "PATCH" });
}

export function eliminarOfertaApi(id) {
  return solicitar(`/api/v1/ofertas/${id}`, { method: "DELETE" });
}
