/**
 * Aplica el tema guardado antes del primer pintado. Va inline en <head> porque
 * cualquier script diferido dejaría ver el tema claro un instante. Con la CSP
 * del proxy necesita el nonce de la petición; /sistema no lleva CSP.
 *
 * suppressHydrationWarning: el navegador vacía el atributo nonce al leerlo del
 * DOM y React lo vería como una diferencia.
 */
export function ThemeScript({ nonce }: { nonce?: string }) {
  return (
    <script
      nonce={nonce}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{
        __html:
          'try{if(localStorage.getItem("theme")==="dark")document.documentElement.dataset.theme="dark"}catch{}',
      }}
    />
  );
}
