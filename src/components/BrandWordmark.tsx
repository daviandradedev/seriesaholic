import Image from "next/image";

export function BrandWordmark() {
  return (
    <span className="brand-wordmark" aria-hidden="true">
      <Image
        src="/media/brand/dandrade-dev-light.png"
        alt=""
        width={1115}
        height={112}
        className="brand-wordmark-img brand-wordmark-light"
        priority
      />
      <Image
        src="/media/brand/dandrade-dev-dark.png"
        alt=""
        width={1115}
        height={112}
        className="brand-wordmark-img brand-wordmark-dark"
        priority
      />
    </span>
  );
}
