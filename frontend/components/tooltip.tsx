import { FC, ReactNode } from "react";
import { Tooltip as HeroTooltip } from "@heroui/react";

type Props = {
  children: ReactNode;
  content: ReactNode;
  delay?: number;
};

export const Tooltip: FC<Props> = ({ children, content, delay = 0 }) => (
  <HeroTooltip closeDelay={500} delay={delay}>
    {/* triggers wrap plain text here, so they shouldn't act as buttons or tab stops */}
    <HeroTooltip.Trigger className="w-fit" role="none" tabIndex={-1}>
      {children}
    </HeroTooltip.Trigger>
    <HeroTooltip.Content showArrow>
      <HeroTooltip.Arrow />
      {content}
    </HeroTooltip.Content>
  </HeroTooltip>
);
