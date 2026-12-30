type MetricSize = "hero" | "case" | "featured" | "row";

/**
 * `context` es obligatorio a propósito: un dato sin fuente no se puede defender
 * en una entrevista, que es la regla editorial del sitio.
 *
 * Sin nowrap: en una fila de tres métricas cada columna puede partir el dato
 * en dos líneas, lo que no puede es solaparse con la vecina.
 */
const numeral: Record<MetricSize, string> = {
  hero: "w-fit text-gradient text-numeral-hero",
  case: "text-numeral-case text-primary",
  featured: "text-numeral-featured text-primary",
  row: "text-numeral-row text-primary",
};

const context = "text-caption text-muted";

export function MetricWithContext({
  value,
  context: text,
  size = "row",
  className = "",
}: {
  value: string;
  context: string;
  size?: MetricSize;
  className?: string;
}) {
  return (
    <div data-metric className={`break-safe ${className}`}>
      <p className={`font-mono font-medium ${numeral[size]}`}>{value}</p>
      <p className={`mt-2 ${context}`}>{text}</p>
    </div>
  );
}

export function MetricList({
  items,
  size = "row",
  className = "",
}: {
  items: { value: string; context: string }[];
  size?: MetricSize;
  /** Columnas y separaciones: cada bloque decide cuántas caben. */
  className?: string;
}) {
  return (
    <dl className={`grid ${className}`}>
      {items.map((m) => (
        <div key={m.value} data-metric className="break-safe">
          <dt className={`font-mono font-medium ${numeral[size]}`}>{m.value}</dt>
          <dd className={`mt-2 ${context}`}>{m.context}</dd>
        </div>
      ))}
    </dl>
  );
}
