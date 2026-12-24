import Image from "next/image";
import type { ImageAsset } from "@/content/types";

/** Gambar pengganti hero saat WebGL tidak tersedia. Hanya hiasan, jadi tanpa alt. */
export function HeroImage({ src, width, height }: ImageAsset) {
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt=""
      sizes="(min-width: 701px) 40vw, 78vw"
      className="absolute top-[6%] right-[11%] h-auto w-[78%] tablet:top-[18%] tablet:right-[5%] tablet:w-[40%]"
    />
  );
}
