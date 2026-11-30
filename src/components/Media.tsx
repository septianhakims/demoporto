import Image from "next/image";

type Props = {
  /** resolved src, or null if the file isn't there yet */
  src: string | null;
  /** where the file is expected — shown on the placeholder */
  path: string;
  alt?: string;
  sizes: string;
  eager?: boolean;
};

/** Image that fills its parent, or a quiet placeholder telling you which file to add. */
export function Media({ src, path, alt = "", sizes, eager }: Props) {
  if (!src) {
    return (
      <div className="media-ph">
        <span>public{path}</span>
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
