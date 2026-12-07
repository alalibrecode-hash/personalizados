/** "522211201356" → "+52 221 120 1356" (números de México con lada de país). */
export function formatearTelefono(numero: string): string {
  return `+${numero.slice(0, 2)} ${numero.slice(2, 5)} ${numero.slice(5, 8)} ${numero.slice(8)}`;
}
