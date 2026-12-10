import assert from "node:assert/strict";
import test from "node:test";
import { agregarLinea, cambiarCantidad, leerCarrito, mensajePedido, subtotal, enlaceWhatsApp, type Seleccion } from "../src/services/carrito.ts";

const cafe: Seleccion = {
  tipo: "cafe", producto: "almirante-rojo", nombre: "Almirante Rojo",
  precio: 8900, presentacion: "Molido", frecuencia: "Quincenal",
};

test("agrupa configuraciones iguales y conserva las que tienen otra frecuencia", () => {
  const repetido = agregarLinea(agregarLinea([], cafe), cafe);
  const carrito = agregarLinea(repetido, { ...cafe, frecuencia: "Semanal" });
  assert.equal(carrito.length, 2);
  assert.equal(carrito[0].cantidad, 2);
  assert.equal(subtotal(carrito), 26700);
  assert.equal(cambiarCantidad(carrito, carrito[0].clave, 0).length, 1);
});

test("tolera un carrito corrupto y restaura solo configuraciones válidas", () => {
  const valido = agregarLinea([], cafe);
  assert.deepEqual(leerCarrito("invalido"), []);
  assert.deepEqual(leerCarrito(JSON.stringify([false, { ...valido[0], cantidad: 2.4 }, valido[0]])), valido);
});

test("arma el mensaje con molienda, frecuencia, envío y pago sin enviar nada", () => {
  const msg = mensajePedido(agregarLinea([], cafe), "SINPE Móvil");
  assert.match(msg, /Almirante Rojo/);
  assert.match(msg, /Molido/);
  assert.match(msg, /Quincenal/);
  assert.match(msg, /SINPE Móvil/);
  assert.match(msg, /Costa Rica/);
  assert.equal(enlaceWhatsApp("", msg), null);
  assert.equal(new URL(enlaceWhatsApp("506 8888-8888", msg)!).searchParams.get("text"), msg);
});
