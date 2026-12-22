import type { ComponentPropsWithoutRef } from "react";

type Tag = "div" | "section" | "header" | "article";

/**
 * The standard page container: the gutter (16 / 24 / 32px) sits outside a
 * 1200px box, as on /ca/drivers and the landing sections, so content is a full
 * 1200px wide on desktop. Articles, the articles index, the accountant pages
 * and the integration pages all take their width from here.
 *
 * `className` styles the outer element (vertical padding, scroll margin);
 * `innerClassName` the 1200px box. Long-form text inside it keeps a readable
 * measure through `.page-prose` (receiptone-tokens.css) or `max-w-measure`.
 */
export function PageContainer({
  as,
  className = "",
  innerClassName = "",
  children,
  ...rest
}: ComponentPropsWithoutRef<"section"> & { as?: Tag; innerClassName?: string }) {
  // One concrete tag for the type checker; every Tag takes the same attributes.
  const Outer = (as ?? "div") as "section";
  return (
    <Outer {...rest} className={`w-full px-4 sm:px-6 lg:px-8 ${className}`.trim()}>
      <div className={`mx-auto w-full max-w-page ${innerClassName}`.trim()}>{children}</div>
    </Outer>
  );
}
