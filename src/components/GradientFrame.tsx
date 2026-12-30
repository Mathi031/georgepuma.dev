import type { ComponentProps, ReactNode } from "react";

/** Marco de gradiente: reservado al proyecto destacado y al cierre de cada caso. */
export function GradientFrame({
  as: As = "div",
  children,
  ...props
}: { as?: "div" | "article"; children: ReactNode } & Omit<ComponentProps<"div">, "className">) {
  return (
    <As
      className="rounded-[20px] p-1 md:rounded-3xl md:p-2"
      // `background` y no bg-(image:): el gradiente termina en un color base.
      style={{ background: "var(--gradient-frame)" }}
      {...props}
    >
      <div className="rounded-2xl bg-bg px-5 py-7 md:p-10 xl:p-12">{children}</div>
    </As>
  );
}
