"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { FotoMerch } from "@/components/FotoMerch";
import { Icono } from "@/components/Icono";
import type { Articulo } from "@/data/merch";
import { agregarAlCarrito } from "@/services/carrito-local";
import { colones } from "@/services/precios";

export function FichaMerch({ articulo }: { articulo: Articulo }) {
  const id = useId();
  const [color, setColor] = useState(articulo.colores[0]);
  const [talla, setTalla] = useState(articulo.tallas[0] ?? "");
  const [detalle, setDetalle] = useState(false);

  return (
    <div className="contenedor seccion">
      <Link href="/merch" className="volver">← Merch</Link>
      <div className="detalle-columnas">
        <div>
          <div className="foto-producto galeria-merch"><FotoMerch articulo={articulo} color={color} detalle={detalle} /></div>
          <div className="grupo-opciones galeria-controles" aria-label="Vista del producto">
            <button type="button" className="boton-secundario" aria-pressed={!detalle} onClick={() => setDetalle(false)}>Frente</button>
            <button type="button" className="boton-secundario" aria-pressed={detalle} onClick={() => setDetalle(true)}>Detalle</button>
          </div>
        </div>
        <section className="detalle-compra" data-revelar="opciones-merch">
          <h1 className="titulo-pagina">{articulo.nombre}</h1>
          <p><strong className="precio">{colones(articulo.precio)}</strong></p>
          <p>{articulo.detalle}</p>
          <form className="opciones-producto" onSubmit={evento => {
            evento.preventDefault();
            agregarAlCarrito({ tipo: "merch", producto: articulo.id, nombre: articulo.nombre, precio: articulo.precio, talla, color: color.nombre, foto: color.foto });
          }}>
            {articulo.tallas.length > 0 && <fieldset><legend>Talla</legend><div className="grupo-opciones">
              {articulo.tallas.map(valor => <label className="opcion" key={valor}><input type="radio" name={`${id}-talla`} checked={talla === valor} onChange={() => setTalla(valor)} />{valor}</label>)}
            </div></fieldset>}
            {articulo.colores.length > 1 ? <fieldset><legend>Color</legend><div className="grupo-opciones">
              {articulo.colores.map(valor => <label className="opcion" key={valor.nombre}><input type="radio" name={`${id}-color`} checked={color.nombre === valor.nombre} onChange={() => setColor(valor)} />{valor.nombre}</label>)}
            </div></fieldset> : <p>Color: {color.nombre}</p>}
            <button type="submit" className="boton">Agregar al carrito <Icono nombre="flecha" /></button>
          </form>
        </section>
      </div>
    </div>
  );
}
