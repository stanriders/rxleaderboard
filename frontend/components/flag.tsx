import { FC } from "react";

type Props = { country: string | null; width: number };

export const Flag: FC<Props> = (props) => {
  if (!props.country) return null;

  const flagName = props.country
    .split("")
    .map((c) => (c.charCodeAt(0) + 127397).toString(16))
    .join("-");

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={props.country}
      className="min-w-3"
      src={`https://osu.ppy.sh/assets/images/flags/${flagName}.svg`}
      style={{ width: props.width }}
    />
  );
};
