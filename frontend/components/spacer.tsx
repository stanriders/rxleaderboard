import { FC } from "react";

type Props = { x?: number; y?: number };

export const Spacer: FC<Props> = ({ x = 1, y = 1 }) => (
  <span
    aria-hidden="true"
    className="block h-px w-px"
    style={{ marginLeft: `${x * 0.25}rem`, marginTop: `${y * 0.25}rem` }}
  />
);
