import { type ReactNode, useId } from "react";

type Props = {
  etiqueta: string;
  /** Dibuja el control (input, textarea…) con el id que lo une a su etiqueta. */
  children: (id: string) => ReactNode;
};

/** Campo de formulario con su etiqueta. */
export function Campo({ etiqueta, children }: Props) {
  const id = useId();
  return (
    <div className="campo">
      <label htmlFor={id}>{etiqueta}</label>
      {children(id)}
    </div>
  );
}
