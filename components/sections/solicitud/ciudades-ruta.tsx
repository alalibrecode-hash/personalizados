import { claveActividad, repartirDias, type Ruta } from "@/domain/ruta";
import { GrupoOpciones } from "./grupo-opciones";

type Props = {
  ruta: Ruta;
  dias: number;
  /** Claves de las actividades que se quitaron. */
  quitadas: readonly string[];
  alAlternar: (clave: string) => void;
};

const enDias = (n: number) => (n === 1 ? "1 día" : `${n} días`);

/** Ciudades de la ruta con sus días, cómo se sienten y sus actividades: todas vienen elegidas y se pueden quitar. */
export function CiudadesRuta({ ruta, dias, quitadas, alAlternar }: Props) {
  const { pais, ciudades, generales } = ruta;
  const diasCiudad = repartirDias(dias, ciudades.length);
  const alcanzan = diasCiudad.every((d) => d > 0);
  const actividadesDe = (lugar: string, actividades: readonly string[]) => (
    <GrupoOpciones
      nombre={lugar}
      opciones={actividades}
      elegidas={actividades.filter((a) => !quitadas.includes(claveActividad(lugar, a)))}
      multiple
      agregable
      alElegir={(a) => alAlternar(claveActividad(lugar, a))}
    />
  );

  return (
    <ol className="ciudades-ruta">
      {ciudades.map(({ nombre, actividades, ambiente }, i) => (
        <li key={nombre}>
          <p>
            <b>{nombre}</b>
            {alcanzan && ` · ${enDias(diasCiudad[i])}`}
          </p>
          {ambiente && <p className="ciudades-ruta__ambiente">{ambiente}</p>}
          {actividadesDe(nombre, actividades)}
        </li>
      ))}
      {generales.length > 0 && (
        <li>
          <p>
            <b>{`Qué hacer en ${pais}`}</b>
          </p>
          {actividadesDe(pais, generales)}
        </li>
      )}
    </ol>
  );
}
