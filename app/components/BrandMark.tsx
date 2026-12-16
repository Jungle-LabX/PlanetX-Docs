import { assetRoot } from "@/content/release";

export function BrandMark({ size = 42, className = "" }: { size?: number; className?: string }) {
  return (
    <span className={`brand-mark ${className}`} aria-hidden="true"
      style={{ width: size, height: size, maskImage: `url("${assetRoot}/brand/planetx-mark.svg")` }} />
  );
}
