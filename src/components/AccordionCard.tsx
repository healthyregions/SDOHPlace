import * as React from "react";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

type AccordionCardProps = {
  title: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
};

export default function AccordionCard({
  title,
  defaultOpen = false,
  children,
}: AccordionCardProps): JSX.Element {
  return (
    <details
      open={defaultOpen}
      className="group rounded-md border border-lightgray bg-white"
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4 text-almostblack hover:text-frenchviolet [&::-webkit-details-marker]:hidden">
        <h2 className="m-0 font-fredoka text-xl font-normal">{title}</h2>
        <ExpandMoreIcon className="flex-none text-frenchviolet transition-transform group-open:rotate-180" />
      </summary>
      <div className="flex flex-col gap-4 px-6 pb-6 text-base leading-7 text-almostblack">
        {children}
      </div>
    </details>
  );
}
