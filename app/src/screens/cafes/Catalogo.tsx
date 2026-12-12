"use client";

import { useRef, useState } from "react";
import { Icono } from "@/components/Icono";
import { AgregarCafe } from "@/components/SelectorCafe";
import { TarjetaCafe } from "@/components/TarjetaCafe";
import { cafes } from "@/data/cafes";

const filtros = [
  { clave: "linea", titulo: "Línea", opciones: ["Regular", "Premium"] },
  { clave: "proceso", titulo: "Proceso", opciones: [...new Set(cafes.map(cafe => cafe.proceso))] },
  { clave: "variedad", titulo: "Variedad", opciones: [...new Set(cafes.map(cafe => cafe.variedad))] },
  { clave: "region", titulo: "Región", opciones: [...new Set(cafes.map(cafe => cafe.region))] },
  { clave: "notas", titulo: "Notas de cata", opciones: [...new Set(cafes.flatMap(cafe => cafe.notas))].sort((a, b) => a.localeCompare(b, "es")) },
] as const;

type Filtros = Partial<Record<(typeof filtros)[number]["clave"], string>>;

export function Catalogo() {
  const panel = useRef<HTMLDialogElement>(null);
  const vuelta = useRef<HTMLButtonElement | null>(null);
  const [aplicados, setAplicados] = useState<Filtros>({});
  const [borrador, setBorrador] = useState<Filtros>({});
  const [foco, setFoco] = useState<(typeof filtros)[number]["clave"]>();
  const activos = filtros.filter(filtro => aplicados[filtro.clave]);
  const resultados = cafes.filter(cafe => activos.every(({ clave }) => {
    const valor = aplicados[clave];
    return clave === "notas" ? cafe.notas.includes(valor!) : cafe[clave] === valor;
  }));

  function abrir(boton: HTMLButtonElement, clave?: (typeof filtros)[number]["clave"]) {
    vuelta.current = boton;
    setBorrador(aplicados);
    setFoco(clave);
    panel.current?.showModal();
    if (clave) panel.current?.querySelector<HTMLSelectElement>(`select[name="${clave}"]`)?.focus();
  }

  return (
    <>
      <div className="barra-filtros">
        <div className="filtros-escritorio">{filtros.map(filtro => (
          <button type="button" key={filtro.clave} className="boton-secundario" aria-haspopup="dialog" onClick={evento => abrir(evento.currentTarget, filtro.clave)}>
            {filtro.titulo}{aplicados[filtro.clave] ? ` · ${aplicados[filtro.clave]}` : " ▾"}
          </button>
        ))}</div>
        <button type="button" className="boton-secundario filtros-movil" aria-haspopup="dialog" onClick={evento => abrir(evento.currentTarget)}>Filtrar cafés{activos.length ? ` (${activos.length})` : ""}</button>
        <p>Molido a pedido. Coordinamos por WhatsApp.</p>
      </div>
      <div className="resultados-filtros" role="status">
        {activos.length > 0 && <span>{activos.map(filtro => `${filtro.titulo}: ${aplicados[filtro.clave]}`).join(" · ")} · {resultados.length} {resultados.length === 1 ? "resultado" : "resultados"}</span>}
      </div>
      {activos.length > 0 && <button className="boton-texto" type="button" onClick={() => setAplicados({})}>Limpiar filtros</button>}
      {!resultados.length && <p className="aviso">No encontramos cafés con esos filtros. Probá otra combinación.</p>}
      {(["Regular", "Premium"] as const).map(linea => {
        const lotes = resultados.filter(cafe => cafe.linea === linea);
        return lotes.length > 0 && (
          <section className="grupo-catalogo" key={linea} aria-label={linea}>
            <div data-revelar={linea}>
              <h2>{linea}</h2>
              <p>{linea === "Regular" ? "Café para todos los días." : "Cafés de temporada y lotes limitados."}</p>
              {lotes.length > 1 && <p className="guia-carrusel">Deslizá hacia la izquierda para ver más cafés.</p>}
            </div>
            <div data-revelar={`tarjetas-${linea}`} className={lotes.length > 1 ? "cuadricula-productos carrusel-productos" : "cuadricula-productos"}>
              {lotes.map(cafe => <TarjetaCafe key={cafe.id} cafe={cafe} accion={<AgregarCafe cafe={cafe} />} />)}
            </div>
          </section>
        );
      })}
      <dialog ref={panel} className="panel-lateral" aria-labelledby="titulo-filtros" onClose={() => vuelta.current?.focus()}>
        <form className="formulario" onSubmit={evento => { evento.preventDefault(); setAplicados(borrador); panel.current?.close(); }}>
          <div className="panel-encabezado"><h2 id="titulo-filtros">Filtrar cafés</h2><button type="button" className="boton-icono" aria-label="Cerrar filtros" onClick={() => panel.current?.close()}><Icono nombre="cerrar" /></button></div>
          {filtros.map(filtro => (
            <label className="campo" key={filtro.clave}>{filtro.titulo}
              <select name={filtro.clave} autoFocus={foco === filtro.clave} value={borrador[filtro.clave] ?? ""} onChange={evento => setBorrador({ ...borrador, [filtro.clave]: evento.currentTarget.value })}>
                <option value="">Todas las opciones</option>
                {filtro.opciones.map(valor => <option key={valor}>{valor}</option>)}
              </select>
            </label>
          ))}
          <button className="boton">Aplicar filtros</button>
          <button className="boton-secundario" type="button" onClick={() => setBorrador({})}>Limpiar filtros</button>
        </form>
      </dialog>
    </>
  );
}
