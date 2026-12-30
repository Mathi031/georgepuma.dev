import { content, identity, type Locale } from "@/content/site";

const link =
  "inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4 motion-link hover:text-primary-hover";

export function SiteFooter({ locale }: { locale: Locale }) {
  const { ui } = content[locale];
  return (
    <footer className="page flex flex-wrap items-center justify-between gap-x-8 gap-y-2 pb-12 pt-6 text-label text-muted">
      <p>
        © {new Date().getFullYear()} {identity.fullName}
      </p>
      <p className="flex gap-6">
        <a href={identity.repo} rel="noopener" className={link}>
          {ui.footer.source}
        </a>
        <a href={identity.ci} rel="noopener" className={link}>
          {ui.footer.ci}
        </a>
      </p>
    </footer>
  );
}
