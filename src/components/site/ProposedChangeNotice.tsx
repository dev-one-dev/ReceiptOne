import type { ProposedChange } from "@/lib/tax-deadlines-page";

/** A proposed rule change, in the articles' callout style (ember stripe, ink text). */
export function ProposedChangeNotice({
  notice,
  newTab,
}: {
  notice: ProposedChange;
  newTab: string;
}) {
  return (
    <aside
      aria-labelledby="proposed-change"
      className="overflow-hidden rounded-card border border-hairline bg-white"
    >
      <div className="flex gap-0">
        <div className="w-1 shrink-0 bg-ember" aria-hidden />
        <div className="p-4 sm:p-5">
          <p className="eyebrow">{notice.label}</p>
          <h2 id="proposed-change" className="mt-1 text-h3 tracking-h3 text-ink">
            {notice.heading}
          </h2>
          <p className="mt-2 max-w-3xl text-body text-ink-80">{notice.text}</p>
          <p className="mt-2 max-w-3xl text-body font-medium text-ink">{notice.current}</p>
          <p className="mt-3 text-sm text-ink-60">
            <a
              href={notice.link.url}
              target="_blank"
              rel="noopener"
              data-no-anim
              className="underline underline-offset-2 hover:text-ink"
            >
              {notice.link.label}
              <span className="sr-only"> {newTab}</span>
            </a>
          </p>
        </div>
      </div>
    </aside>
  );
}
