import { LOGOS, type Brand } from "@/lib/brand-logos";

/** A partner logo in a 40px row; see src/lib/brand-logos.ts for the sizing rules. */
export function BrandLogo({
  brand,
  eager = false,
  className = "",
}: {
  brand: Brand;
  /** Above the fold (integration page hero): load eagerly. */
  eager?: boolean;
  className?: string;
}) {
  const logo = LOGOS[brand];
  return (
    <div className={`flex h-10 items-center ${className}`}>
      <img
        src={logo.src}
        width={logo.width}
        height={logo.height}
        alt=""
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        className="block"
      />
    </div>
  );
}
