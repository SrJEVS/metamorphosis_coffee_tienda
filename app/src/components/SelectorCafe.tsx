"use client";

import { useId, useState } from "react";
import { avisoMolienda, frecuencias, presentaciones, type Cafe } from "@/data/cafes";
import type { SeleccionCafe } from "@/services/carrito";
import { agregarAlCarrito } from "@/services/carrito-local";
import { Icono } from "./Icono";

export function SelectorCafe({ cafe }: { cafe: Cafe }) {
  const id = useId();
  const [presentacion, setPresentacion] = useState<SeleccionCafe["presentacion"]>("Grano");
  const [recurrente, setRecurrente] = useState(false);
  const [frecuencia, setFrecuencia] = useState<SeleccionCafe["frecuencia"]>("Quincenal");

  return (
    <form className="opciones-producto" onSubmit={evento => {
      evento.preventDefault();
      agregarAlCarrito({ tipo: "cafe", producto: cafe.id, nombre: cafe.nombre, precio: cafe.precio, presentacion, frecuencia: recurrente ? frecuencia : "Compra única" });
    }}>
      <fieldset>
        <legend>Presentación</legend>
        <div className="grupo-opciones">
          {presentaciones.map(valor => <label className="opcion" key={valor}><input type="radio" name={`${id}-presentacion`} checked={presentacion === valor} onChange={() => setPresentacion(valor)} />{valor}</label>)}
        </div>
      </fieldset>
      {presentacion === "Molido" && <p className="aviso" role="status">{avisoMolienda}</p>}
      <fieldset>
        <legend>Tipo de compra</legend>
        <div className="grupo-opciones">
          <label className="opcion"><input type="radio" name={`${id}-compra`} checked={!recurrente} onChange={() => setRecurrente(false)} />Compra única</label>
          <label className="opcion"><input type="radio" name={`${id}-compra`} checked={recurrente} onChange={() => setRecurrente(true)} />Entrega recurrente</label>
        </div>
      </fieldset>
      {recurrente && (
        <label className="campo">Frecuencia
          <select value={frecuencia} onChange={e => setFrecuencia(e.currentTarget.value as SeleccionCafe["frecuencia"])}>
            {frecuencias.slice(1).map(valor => <option key={valor}>{valor}</option>)}
          </select>
        </label>
      )}
      <button className="boton">Agregar al carrito <Icono nombre="flecha" /></button>
    </form>
  );
}

export function AgregarCafe({ cafe }: { cafe: Cafe }) {
  return (
    <button type="button" className="boton-secundario" aria-label={`Agregar ${cafe.nombre} al carrito`} onClick={() => agregarAlCarrito({
      tipo: "cafe", producto: cafe.id, nombre: cafe.nombre, precio: cafe.precio, presentacion: "Grano", frecuencia: "Compra única",
    })}>
      Agregar al carrito
    </button>
  );
}
