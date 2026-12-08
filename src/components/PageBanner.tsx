import * as React from "react";
import Image from "next/image";

type PageBannerProps = {
  title: string;
  iconSrc: string;
  iconAlt: string;
};

export default function PageBanner({
  title,
  iconSrc,
  iconAlt,
}: PageBannerProps): JSX.Element {
  return (
    <div className="w-full bg-lightviolet px-5 py-8">
      <div className="mx-auto flex max-w-[1068px] items-center gap-3 min-[940px]:gap-8">
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={80}
          height={80}
          className="h-[50px] w-[50px] flex-none object-contain min-[940px]:h-20 min-[940px]:w-20"
        />
        <h1 className="m-0 font-fredoka text-2xl font-normal min-[940px]:text-[3em]">
          {title}
        </h1>
      </div>
    </div>
  );
}
