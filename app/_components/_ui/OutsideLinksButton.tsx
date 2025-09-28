import Link from "next/link";
import { ReactNode } from "react";

interface OutsideLinksButtonProps {
  href: string;
  children: ReactNode;
  download?: boolean;
}

export const OutsideLinksButton = ({
  href,
  children,
  download,
}: OutsideLinksButtonProps) => {
  return (
    <Link
      download={download}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="body-text text-accent-400/70 transition-all duration-300 hover:text-accent-400"
    >
      {children}
    </Link>
  );
};
