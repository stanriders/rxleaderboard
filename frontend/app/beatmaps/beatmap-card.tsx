import { Card } from "@heroui/react";
import { FC } from "react";

import { ListingBeatmap } from "@/api/types";
import { Link } from "@/components/link";

type Props = { beatmap: ListingBeatmap };

export const BeatmapCard: FC<Props> = (props) => {
  const beatmap = props.beatmap;

  return (
    <Link href={`/beatmaps/${beatmap.id}`}>
      <Card
        key={beatmap.id}
        className="w-full cursor-pointer transition-transform active:scale-[0.97]"
      >
        <Card.Header className="absolute items-start! h-32 dark:bg-linear-to-t dark:from-black/5 dark:to-black/60">
          <Card className="w-full bg-background/80 dark:bg-background/20 backdrop-blur-md backdrop-saturate-150">
            <Card.Content>
              <p className="text-primary-300 text-xs">{beatmap.artist}</p>
              <p className="text-primary-500 text-md">{beatmap.title}</p>
            </Card.Content>
          </Card>
        </Card.Header>
        <div
          className="z-0 w-full h-32 bg-cover bg-center rounded-large"
          style={{
            backgroundImage: `url(https://assets.ppy.sh/beatmaps/${beatmap.beatmapSetId}/covers/cover.jpg)`,
          }}
        />
        <Card.Content className="p-2 flex flex-row text-sm">
          <div className="flex grow flex-col overflow-hidden">
            <p className="text-primary-400 truncate">
              {beatmap.difficultyName}
            </p>
            <p className="text-default-600">{beatmap.status}</p>
          </div>

          <div className="flex grow flex-col justify-right text-right">
            <p className="text-primary-400">
              {beatmap.starRating?.toFixed(2)}*
            </p>
            <p className="text-default-600">{beatmap.playcount} scores</p>
          </div>
        </Card.Content>
      </Card>
    </Link>
  );
};
