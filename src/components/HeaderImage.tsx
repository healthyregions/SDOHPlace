import React from "react";
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
};

export default function HeaderImage({ src, alt }: Props) {
  return (
    <div className="relative">
      <Image
        src={src}
        alt={alt}
        width={0}
        height={0}
        sizes="100vw"
        style={{ width: "100%", height: "auto" }}
      />
    </div>
  );
}
