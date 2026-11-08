import type { Metadata } from "next";

import { Card } from "@heroui/react";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { BeatmapPageTable } from "./table";

import { ApiBase } from "@/api/address";
import { readJson } from "@/api/response";
import { BeatmapModel, ScoreModel } from "@/api/types";
import { Link } from "@/components/link";
import { Spacer } from "@/components/spacer";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const beatmap: BeatmapModel = await fetch(`${ApiBase}/beatmaps/${id}`, {
    next: { revalidate: 15 },
    headers: Object.fromEntries(await headers()),
  })
    .then(readJson)
    .catch((error) => console.log("Beatmap metadata fetch error: " + error));

  if (!beatmap) return {};

  return {
    title: beatmap.title,
  };
}

export default async function BeatmapPage({ params }: Props) {
  const { id } = await params;
  const requestHeaders = Object.fromEntries(await headers());
  const beatmap: BeatmapModel = await fetch(`${ApiBase}/beatmaps/${id}`, {
    next: { revalidate: 3600 },
    headers: requestHeaders,
  })
    .then(readJson)
    .catch((error) => console.log("Beatmap info fetch error: " + error));

  if (!beatmap) return notFound();

  const scores: ScoreModel[] | undefined = await fetch(
    `${ApiBase}/beatmaps/${id}/scores`,
    {
      next: { revalidate: 15 },
      headers: requestHeaders,
    },
  )
    .then(readJson)
    .catch((error) => console.log("Beatmap scores fetch error: " + error));

  return (
    <>
      <Card>
        <Card.Header className="absolute top-1 items-start! md:h-48 h-32">
          <Card className="max-h-40 min-w-24 mr-4">
            <Card.Content>
              <Link
                isExternal
                className="text-primary-500 text-md md:text-xl text-ellipsis"
                href={`https://osu.ppy.sh/beatmaps/${beatmap.id}`}
              >
                {beatmap.artist} - {beatmap.title}
              </Link>
              <p className="text-primary-300 text-sm">
                {beatmap.difficultyName}
              </p>
            </Card.Content>
          </Card>
          <div className="grow" />
          <Card className="min-w-20 justify-right">
            <Card.Content>
              <p className="text-primary-300 text-center text-xs md:text-md">
                {beatmap.status}
              </p>
            </Card.Content>
          </Card>
        </Card.Header>
        <div
          className="z-0 w-full md:h-48 h-32 bg-cover bg-center rounded-large"
          style={{
            backgroundImage: `url(https://assets.ppy.sh/beatmaps/${beatmap.beatmapSetId}/covers/cover@2x.jpg)`,
          }}
        />
        <Card.Content className="flex flex-row">
          <div className="flex flex-auto flex-col basis-1/2">
            <p className="text-default-400 text-xs">
              Circe Size: {beatmap.circleSize}
            </p>
            <p className="text-default-400 text-xs">
              Approach Rate: {beatmap.approachRate}
            </p>
            <p className="text-default-400 text-xs">
              Overall Difficulty: {beatmap.overallDifficulty}
            </p>
            <p className="text-default-400 text-xs">
              BPM: {beatmap.beatsPerMinute}
            </p>
          </div>
          <div className="flex flex-col flex-auto basis-1/2">
            <p className="text-default-300 text-right">
              {beatmap.starRatingNormal?.toFixed(2)}*
            </p>
            <p className="text-2xl md:text-3xl text-right">
              {beatmap.starRating ? (
                `${beatmap.starRating.toFixed(2)}*`
              ) : (
                <>-</>
              )}
            </p>
          </div>
        </Card.Content>
      </Card>
      <Spacer y={8} />
      <BeatmapPageTable scores={scores ?? []} />
    </>
  );
}
