import { ComponentProps, FC } from "react";
import { Link as HeroLink } from "@heroui/react";
import clsx from "clsx";

type Props = ComponentProps<typeof HeroLink> & {
  isExternal?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
  title?: string;
};

export const Link: FC<Props> = ({
  isExternal,
  size,
  className,
  title,
  ...props
}) => {
  const link = (
    <HeroLink
      className={clsx(
        size === "sm" && "link-sm",
        size === "lg" && "link-lg",
        className,
      )}
      rel={isExternal ? "noopener noreferrer" : undefined}
      target={isExternal ? "_blank" : undefined}
      {...props}
    />
  );

  // React Aria's Link doesn't forward the title attribute
  return title ? <span title={title}>{link}</span> : link;
};
