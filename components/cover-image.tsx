import Image from "next/image";
import { blurData } from "@/lib/blur";
import { classNames } from "@/lib/format";

export function CoverImage({
  src,
  alt,
  className,
  sizes = "(min-width: 1120px) 1120px, 100vw",
  priority = false,
  fillParent = false,
}: {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fillParent?: boolean;
}) {
  const blur = blurData[src];

  return (
    <div
      className={classNames(
        "overflow-hidden bg-navy-mid",
        fillParent ? "absolute inset-0" : "relative",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        sizes={sizes}
        quality={70}
        placeholder={blur ? "blur" : "empty"}
        blurDataURL={blur}
        decoding="async"
        className="object-cover transition-transform duration-500 ease-out motion-reduce:transition-none group-hover:scale-[1.03]"
      />
    </div>
  );
}
