import { strict as assert } from "node:assert";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { iniciarTema, claveTema, resolverTema } from "../src/services/tema.ts";

test("la preferencia explícita tiene prioridad sobre el sistema", () => {
  assert.equal(resolverTema("claro", true), "claro");
  assert.equal(resolverTema("oscuro", false), "oscuro");
});

test("un valor desconocido deja que el sistema determine el tema", () => {
  assert.equal(resolverTema(null, true), "oscuro");
  assert.equal(resolverTema("inválido", false), "claro");
});

test("el tema se aplica antes de hidratar y funciona sin almacenamiento", () => {
  const dataset: Record<string, string> = {};
  const entorno = {
    document: { documentElement: { dataset } },
    matchMedia: () => ({ matches: true }),
    localStorage: {
      getItem(clave: string) {
        assert.equal(clave, claveTema);
        return "claro";
      },
    },
  };

  runInNewContext(iniciarTema, entorno);
  assert.equal(dataset.tema, "claro");

  entorno.localStorage.getItem = () => { throw new Error("Bloqueado"); };
  runInNewContext(iniciarTema, entorno);
  assert.equal(dataset.tema, "oscuro");
});
