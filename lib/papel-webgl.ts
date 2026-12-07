import { type Celda, cortarHoja, type Doblez, type P2, type P3, type Papel, ubicar } from "./origami";

/**
 * Cómo se ve la hoja: la punta en (x, y); hacia dónde apunta; cuánto se ladea (0: desde arriba, π/2: de lado);
 * cuánto se voltea hacia quien mira, y su tamaño.
 */
export type Vista = { x: number; y: number; rumbo: number; ladeo: number; giro: number; escala: number };

export type PapelDibujable = {
  ponerTextura: (dibujo: HTMLCanvasElement) => void;
  /** `blanco`: cuánto se ha borrado lo impreso (0 a 1). */
  pintar: (papel: Papel, doblez: Doblez, vista: Vista, blanco: number) => void;
  cerrar: () => void;
};

const DENSIDAD_MAX = 2;
/** Posición (3), normal (3) y lugar en la foto (2). */
const DATOS = 8;
/** Paso para medir la inclinación del papel. */
const PASO = 0.5;
const PROFUNDIDAD = 4000;
/** Distancia de la cámara, en anchos de pantalla. */
const CAMARA = 1.6;

const VERTICES = `#version 300 es
in vec3 posicion; in vec3 normal; in vec2 lugar;
uniform vec2 pantalla;
out vec3 vNormal; out vec2 vLugar;
void main() {
  vNormal = normal; vLugar = lugar;
  gl_Position = vec4(posicion.x / pantalla.x * 2.0 - 1.0, 1.0 - posicion.y / pantalla.y * 2.0, -posicion.z / ${PROFUNDIDAD}.0, 1.0);
}`;

/** La foto por los dos lados (un poco más clara en el reverso), con luz suave. Plana y de frente, se ve tal cual. */
const COLORES = `#version 300 es
precision highp float;
in vec3 vNormal; in vec2 vLugar;
uniform sampler2D foto;
uniform float blanco;
out vec4 color;
const vec3 LUZ = normalize(vec3(-0.35, -0.6, 0.75));
void main() {
  vec3 n = normalize(vNormal);
  bool frente = n.z > 0.0;
  vec3 hacia = frente ? n : -n;
  vec3 impreso = texture(foto, vLugar).rgb;
  vec3 base = mix(frente ? impreso : mix(vec3(0.97), impreso, 0.82), vec3(1.0), blanco);
  float luz = 1.0 + 0.75 * (dot(hacia, LUZ) - LUZ.z);
  luz = mix(luz, 0.42 + 0.72 * pow(max(dot(hacia, LUZ), 0.0), 0.7), blanco);
  float brillo = pow(max(dot(hacia, normalize(LUZ + vec3(0.0, 0.0, 1.0))), 0.0), 24.0);
  float plano = pow(max(normalize(LUZ + vec3(0.0, 0.0, 1.0)).z, 0.0), 24.0);
  color = vec4(clamp(base * clamp(luz, mix(0.68, 0.5, blanco), 1.2) + 0.14 * max(brillo - plano, 0.0), 0.0, 1.0), 1.0);
}`;

function compilar(gl: WebGL2RenderingContext): WebGLProgram | null {
  const programa = gl.createProgram();
  for (const [tipo, codigo] of [
    [gl.VERTEX_SHADER, VERTICES],
    [gl.FRAGMENT_SHADER, COLORES],
  ] as const) {
    const parte = gl.createShader(tipo);
    if (!parte) return null;
    gl.shaderSource(parte, codigo);
    gl.compileShader(parte);
    gl.attachShader(programa, parte);
  }
  gl.linkProgram(programa);
  return gl.getProgramParameter(programa, gl.LINK_STATUS) ? programa : null;
}

/** Gira la hoja alrededor de su punta, la lleva a la pantalla y le da perspectiva. */
function crearProyeccion({ ancho, alto }: Papel, vista: Vista, camara: number) {
  const [cosL, senL] = [Math.cos(vista.ladeo), Math.sin(vista.ladeo)];
  const [cosG, senG] = [Math.cos(vista.giro), Math.sin(vista.giro)];
  const [cosR, senR] = [Math.cos(vista.rumbo), Math.sin(vista.rumbo)];
  return ([px, py, pz]: P3): P3 => {
    const [x, y] = [px - ancho, py - alto / 2];
    const [y1, z1] = [y * cosL - pz * senL, y * senL + pz * cosL];
    const [x2, z2] = [x * cosG + z1 * senG, z1 * cosG - x * senG];
    const cerca = (camara / (camara - z2 * vista.escala)) * vista.escala;
    return [vista.x + (x2 * cosR - y1 * senR) * cerca, vista.y + (x2 * senR + y1 * cosR) * cerca, z2 * cerca];
  };
}

const restar = (a: P3, b: P3): P3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cruz = (a: P3, b: P3): P3 => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];

/** Triángulos de la hoja doblada, vistos desde la cámara. */
function armarMalla(celdas: readonly Celda[], papel: Papel, doblez: Doblez, vista: Vista, camara: number) {
  const proyectar = crearProyeccion(papel, vista, camara);
  const datos: number[] = [];
  celdas.forEach((celda) => {
    const [cx, cy] = celda.uv.reduce<P2>((s, p) => [s[0] + p[0] / celda.uv.length, s[1] + p[1] / celda.uv.length], [0, 0]);
    const vertices = celda.uv.map((uv) => {
      const en = (p: P2) => proyectar(ubicar(p, celda, papel, doblez));
      // Se mide hacia el centro de la celda para no cruzar el doblez.
      const [sx, sy] = [uv[0] < cx ? PASO : -PASO, uv[1] < cy ? PASO : -PASO];
      const p = en(uv);
      const n = cruz(restar(en([uv[0] + sx, uv[1]]), p), restar(en([uv[0], uv[1] + sy]), p));
      const signo = sx * sy > 0 ? 1 : -1;
      const largo = (Math.hypot(...n) || 1) * signo;
      return [...p, n[0] / largo, n[1] / largo, n[2] / largo, uv[0] / papel.ancho, uv[1] / papel.alto];
    });
    for (let i = 1; i < vertices.length - 1; i++) datos.push(...vertices[0], ...vertices[i], ...vertices[i + 1]);
  });
  return new Float32Array(datos);
}

/** Papel doblable sobre un lienzo; null si el navegador no puede dibujar en 3D. */
export function crearPapel(lienzo: HTMLCanvasElement): PapelDibujable | null {
  const gl = lienzo.getContext("webgl2", { antialias: true, alpha: true });
  const programa = gl && compilar(gl);
  if (!gl || !programa) return null;

  const textura = gl.createTexture();
  let hoja: { papel: Papel; celdas: readonly Celda[] } | null = null;
  let conTextura = false;
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  let desde = 0;
  for (const [nombre, cuantos] of [
    ["posicion", 3],
    ["normal", 3],
    ["lugar", 2],
  ] as const) {
    const indice = gl.getAttribLocation(programa, nombre);
    gl.enableVertexAttribArray(indice);
    gl.vertexAttribPointer(indice, cuantos, gl.FLOAT, false, DATOS * 4, desde * 4);
    desde += cuantos;
  }
  gl.enable(gl.DEPTH_TEST);

  return {
    ponerTextura(dibujo) {
      gl.bindTexture(gl.TEXTURE_2D, textura);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, dibujo);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      conTextura = true;
    },
    pintar(papel, doblez, vista, blanco) {
      const densidad = Math.min(window.devicePixelRatio || 1, DENSIDAD_MAX);
      const { clientWidth: ancho, clientHeight: alto } = lienzo;
      const [w, h] = [Math.round(ancho * densidad), Math.round(alto * densidad)];
      if (lienzo.width !== w || lienzo.height !== h) Object.assign(lienzo, { width: w, height: h });
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      if (!conTextura) return;
      if (hoja?.papel.ancho !== papel.ancho || hoja.papel.alto !== papel.alto) {
        hoja = { papel, celdas: cortarHoja(papel) };
      }
      const malla = armarMalla(hoja.celdas, papel, doblez, vista, ancho * CAMARA);
      gl.uniform2f(gl.getUniformLocation(programa, "pantalla"), ancho, alto);
      gl.uniform1f(gl.getUniformLocation(programa, "blanco"), blanco);
      gl.bufferData(gl.ARRAY_BUFFER, malla, gl.DYNAMIC_DRAW);
      gl.drawArrays(gl.TRIANGLES, 0, malla.length / DATOS);
    },
    cerrar() {
      gl.deleteTexture(textura);
      Object.assign(lienzo, { width: 1, height: 1 });
    },
  };
}
