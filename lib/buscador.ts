import { erroresEntre, erroresPermitidos, normalizar, sonido } from "./texto-busqueda";

export type Sugerencia = {
  /** Lo que se guarda al elegirla. */
  valor: string;
  nombre: string;
  /** Por qué apareció, cuando no fue por su nombre ("Machu Picchu" lleva a Perú). */
  pista: string | null;
};

/** Menor puntaje = mejor coincidencia. */
const PUNTAJE = { escrito: 0, suena: 1, palabra: 2, lugar: 3, error: 4, lugarConError: 7 } as const;
const MAX_SUGERENCIAS = 6;
/** A igual puntaje, va primero el nombre del país que sus otros nombres. */
const CASTIGO_ALIAS = 0.5;

type Texto = { original: string; escrito: string; suena: string };
/** Algo que se puede buscar. */
export type Buscable = {
  valor: string;
  nombre: string;
  alias?: readonly string[];
  /** También sirven para encontrarlo. */
  lugares?: readonly string[];
  /** Se muestra siempre junto al nombre (el país de una ciudad). */
  detalle?: string;
};

type Ficha = { valor: string; nombre: string; detalle?: string; nombres: Texto[]; lugares: Texto[] };

const preparar = (original: string): Texto => ({ original, escrito: normalizar(original), suena: sonido(original) });

/** Cada palabra escrita es el inicio de alguna palabra del texto ("corea sur", "islas mar"). */
const todasLasPalabras = (texto: string, termino: string) =>
  termino.split(" ").every((t) => texto.split(" ").some((palabra) => palabra.startsWith(t)));

/** Errores entre lo escrito y el inicio del texto (o de alguna de sus palabras); null si son demasiados. */
function erroresAlInicio(texto: string, termino: string): number | null {
  const limite = erroresPermitidos(termino);
  if (limite === 0) return null;
  const inicios = [texto, ...texto.split(" ")].flatMap((t) =>
    [-1, 0, 1].map((extra) => t.slice(0, termino.length + extra)),
  );
  const menor = Math.min(...inicios.map((inicio) => erroresEntre(inicio, termino)));
  return menor <= limite ? menor : null;
}

function puntuar(textos: readonly Texto[], termino: Texto) {
  const opciones = textos.flatMap(({ original, escrito, suena }) => {
    if (escrito.startsWith(termino.escrito)) return [{ original, puntaje: PUNTAJE.escrito }];
    if (suena.startsWith(termino.suena)) return [{ original, puntaje: PUNTAJE.suena }];
    if (todasLasPalabras(suena, termino.suena)) return [{ original, puntaje: PUNTAJE.palabra }];
    const errores = erroresAlInicio(suena, termino.suena);
    return errores === null ? [] : [{ original, puntaje: PUNTAJE.error + errores }];
  });
  return opciones.sort((a, b) => a.puntaje - b.puntaje).at(0);
}

function evaluar(ficha: Ficha, termino: Texto) {
  const porNombre = puntuar(ficha.nombres, termino);
  const porLugar = puntuar(ficha.lugares, termino);
  const puntajeLugar = porLugar && (porLugar.puntaje < PUNTAJE.error ? PUNTAJE.lugar : PUNTAJE.lugarConError);
  if (porNombre && (puntajeLugar === undefined || porNombre.puntaje <= puntajeLugar)) {
    const esAlias = porNombre.original !== ficha.nombre;
    return {
      puntaje: porNombre.puntaje + (esAlias ? CASTIGO_ALIAS : 0),
      pista: esAlias ? porNombre.original : null,
    };
  }
  return porLugar && puntajeLugar !== undefined ? { puntaje: puntajeLugar, pista: porLugar.original } : null;
}

/**
 * Buscador que perdona cómo se escribe: acentos, letras que suenan igual (s/z/c, b/v, k/c…), errores de dedo,
 * otros nombres (Holanda) y lugares conocidos. A igual coincidencia respeta el orden de la lista.
 */
export function crearBuscador(buscables: readonly Buscable[]) {
  const fichas: Ficha[] = buscables.map(({ valor, nombre, alias = [], lugares = [], detalle }) => ({
    valor,
    nombre,
    detalle,
    nombres: [nombre, ...alias].map(preparar),
    lugares: lugares.filter(Boolean).map(preparar),
  }));

  return (texto: string, omitir: readonly string[]): Sugerencia[] => {
    const termino = preparar(texto);
    const esLetraRepetida = termino.escrito.length > 2 && termino.suena.length === 1; // "zzzz"
    if (!termino.suena || esLetraRepetida) return [];
    return fichas
      .filter(({ valor }) => !omitir.includes(valor))
      .flatMap((ficha) => {
        const resultado = evaluar(ficha, termino);
        return resultado ? [{ ficha, ...resultado }] : [];
      })
      .sort((a, b) => a.puntaje - b.puntaje)
      .slice(0, MAX_SUGERENCIAS)
      .map(({ ficha, pista }) => ({ valor: ficha.valor, nombre: ficha.nombre, pista: ficha.detalle ?? pista }));
  };
}
