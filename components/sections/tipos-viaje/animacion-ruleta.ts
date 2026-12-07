import { gsap } from "gsap";
import { crearEstela } from "./estela";
import { crearVuelo } from "./vuelo-ruleta";

/** Giro entre una palabra y la siguiente (grados), y cuántas se ven a cada lado. */
const PASO_GRADOS = 11;
const VISIBLES = 4;
const DESENFOQUE_PX = 2.2;
const OPACIDAD_VECINA = 0.55;
/** Espera a que salga el avión de la pantalla de carga. */
const ESPERA_S = 0.2;
/** La ruleta se arma palabra por palabra. */
const ARMAR_S = 0.9;
const ARMAR_ESCALONADO_S = 0.11;
const DESPLAZAMIENTO_ARMAR_EM = 1.6;
/** Ya armada, gira casi de inmediato una vuelta y cae en la última. */
const LEER_S = 0.1;
const VUELTAS = 1;
const GIRO_S = 2.6;
/** Pausa al caer, antes de irse al centro. */
const PAUSA_S = 0.7;
const QUEDARSE_S = 0.7;
/** El avión llega dejando estela, toca la palabra y se abre lo demás. */
const LLEGAR_S = 1.5;
const ABRIR_S = 1.2;
const BORRAR_S = 0.3;
const EMPUJE = 1.06;
/** Dónde toca la punta: cuánto más arriba del centro de la palabra, en su tamaño de letra. */
const TOQUE_EM = 0.4;
const ESCALA_FINAL = 1.15;
/** Momento en que el avión toca la palabra y se abre todo. */
export const ETIQUETA_ABRIR = "abrir";

type Partes = {
  capa: HTMLElement;
  rueda: HTMLElement;
  palabras: HTMLElement[];
  /** Se van al caer en la última palabra (flecha y botón). */
  acompanantes: HTMLElement[];
  /** Fondo que se abre con la estela. */
  fondo: HTMLCanvasElement;
  /** Lienzo del avión y foto de la que está hecho. */
  lienzo: HTMLCanvasElement;
  foto: string;
  alAbrir: () => void;
};

type Estado = {
  posicion: number;
  /** Visibilidad de las palabras que no están al centro (0 a 1). */
  vecinas: number;
  /** Qué tanto ha entrado cada palabra (0 a 1). */
  entradas: number[];
};

/** Distancia más corta entre una palabra y la posición, dando la vuelta a la lista (nunca queda vacía). */
const distanciaCircular = (i: number, posicion: number, total: number) => {
  const vuelta = (((i - posicion + total / 2) % total) + total) % total;
  return vuelta - total / 2;
};

/** Coloca cada palabra en el arco: nítida al centro; girada, tenue y borrosa conforme se aleja. */
function colocar(palabras: HTMLElement[], { posicion, vecinas, entradas }: Estado) {
  palabras.forEach((palabra, i) => {
    const lejos = distanciaCircular(i, posicion, palabras.length);
    const distancia = Math.abs(lejos);
    if (distancia > VISIBLES) {
      palabra.style.visibility = "hidden";
      return;
    }
    const cerca = Math.max(0, 1 - distancia);
    const tenue = OPACIDAD_VECINA * (1 - distancia / (VISIBLES + 1)) * vecinas;
    palabra.style.visibility = "visible";
    palabra.style.opacity = `${(tenue + (1 - tenue) * cerca) * entradas[i]}`;
    palabra.style.filter = `blur(${distancia * DESENFOQUE_PX}px)`;
    palabra.style.transform = `translateY(-50%) rotate(${lejos * PASO_GRADOS}deg) translateX(${(entradas[i] - 1) * DESPLAZAMIENTO_ARMAR_EM}em)`;
  });
}

/**
 * Ruleta: se arma palabra por palabra, se queda quieta, gira hasta caer en la última, la lleva al
 * centro y llega el avión: su estela va descubriendo el banner y, al tocar la palabra, se abre lo demás. Debe llamarse dentro de gsap.context.
 * Devuelve la línea de tiempo en pausa.
 */
export function crearRuleta({ capa, rueda, palabras, acompanantes, fondo, lienzo, foto, alAbrir }: Partes) {
  const total = palabras.length;
  const ultima = total - 1;
  const anchoUltima = palabras[ultima].offsetWidth;
  const estado: Estado = { posicion: 0, vecinas: 1, entradas: palabras.map(() => 0) };
  const pintar = () => colocar(palabras, estado);

  const alCentro = () => capa.offsetWidth / 2 - rueda.offsetLeft - anchoUltima / 2;

  const letra = parseFloat(getComputedStyle(rueda).fontSize) * ESCALA_FINAL;
  const toque = { x: capa.offsetWidth / 2, y: capa.offsetHeight / 2 - letra * TOQUE_EM };
  const vuelo = crearVuelo(lienzo, foto, toque);
  const abrirFondo = crearEstela(fondo);
  const avion = { distancia: vuelo.trayecto.inicio, apertura: 0 };
  const volar = () => {
    vuelo.pintar(avion.distancia);
    abrirFondo(vuelo.trayecto, avion.distancia, avion.apertura);
  };
  abrirFondo(vuelo.trayecto, avion.distancia, 0);
  capa.dataset.estela = "";

  rueda.style.transformOrigin = `${anchoUltima / 2}px 50%`;
  pintar();
  const linea = gsap
    .timeline({ paused: true, delay: ESPERA_S, onUpdate: pintar })
    .from(acompanantes, { autoAlpha: 0, duration: ARMAR_S }, 0);

  // Se arma de arriba hacia abajo, según el lugar de cada palabra en el arco.
  palabras.forEach((_, i) => {
    const turno = Math.max(0, distanciaCircular(i, 0, total) + VISIBLES);
    linea.to(estado.entradas, { [i]: 1, duration: ARMAR_S, ease: "power3.out" }, turno * ARMAR_ESCALONADO_S);
  });

  return linea
    .to(
      estado,
      { posicion: VUELTAS * total + ultima, duration: GIRO_S, ease: "power3.out" },
      linea.duration() + LEER_S,
    )
    .to(estado, { vecinas: 0, duration: QUEDARSE_S }, `>${PAUSA_S}`)
    .to(acompanantes, { autoAlpha: 0, duration: QUEDARSE_S / 2 }, "<")
    .to(rueda, { x: alCentro, scale: ESCALA_FINAL, duration: QUEDARSE_S, ease: "power2.inOut" }, "<")
    .to(avion, { distancia: 0, duration: LLEGAR_S, ease: "power1.in", onUpdate: volar }, ">-0.1")
    .addLabel(ETIQUETA_ABRIR)
    // El banner ya debe verse dentro de la estela.
    .call(alAbrir, undefined, `${ETIQUETA_ABRIR}-=${LLEGAR_S}`)
    .to(rueda, { scale: ESCALA_FINAL * EMPUJE, autoAlpha: 0, duration: BORRAR_S, ease: "power2.out" }, ETIQUETA_ABRIR)
    .to(avion, { distancia: vuelo.fin, duration: ABRIR_S, ease: "power1.in", onUpdate: volar }, ETIQUETA_ABRIR)
    .to(avion, { apertura: 1, duration: ABRIR_S, ease: "power2.inOut" }, ETIQUETA_ABRIR)
    // `display`, no visibilidad: las palabras fijan la suya y seguirían tapando los clics.
    .set([capa, lienzo], { display: "none" })
    .call(vuelo.cerrar);
}
