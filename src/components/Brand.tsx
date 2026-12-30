import { identity } from "@/content/site";
import { Link } from "@/i18n/navigation";

type BrandProps = {
  aria: string;
  /** Antepone una flecha decorativa en las páginas de caso. */
  back?: boolean;
};

export function Brand({ aria, back = false }: BrandProps) {
  return (
    <Link
      href="/"
      aria-label={aria}
      className="inline-flex min-h-11 items-center gap-1.5 font-display text-body font-semibold tracking-[-0.01em] motion-link hover:text-primary"
    >
      {back ? <span aria-hidden="true">←</span> : null}
      {identity.siteName}
    </Link>
  );
}
