import type { Metadata } from "next";

import { Avatar, Card, Chip } from "@heroui/react";
import { Fragment } from "react";
import { notFound } from "next/navigation";
import { headers } from "next/headers";

import { ScoresContainer } from "./scores";

import { PlaycountChart } from "@/components/playcount-chart";
import { siteConfig } from "@/config/site";
import { ApiBase } from "@/api/address";
import { readJson } from "@/api/response";
import { Flag } from "@/components/flag";
import { Link } from "@/components/link";
import { Spacer } from "@/components/spacer";
import { ScoreModel, ExtendedUserModel } from "@/api/types";
import { Score } from "@/components/score";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const player: ExtendedUserModel = await fetch(`${ApiBase}/players/${id}`, {
    next: { revalidate: 15 },
    headers: Object.fromEntries(await headers()),
  })
    .then(readJson)
    .catch((error) => console.log("User metadata fetch error: " + error));

  if (!player) return {};

  return {
    title: player.username,
    openGraph: {
      siteName: siteConfig.name,
      type: "website",
      description: `#${player.rank ?? "-"} - ${player.totalPp?.toFixed(2) ?? "-"}pp`,
      images: [`https://a.ppy.sh/${player.id}`],
    },
  };
}

export default async function UserPage({ params }: Props) {
  const { id } = await params;
  const requestHeaders = Object.fromEntries(await headers());
  const player: ExtendedUserModel = await fetch(`${ApiBase}/players/${id}`, {
    next: { revalidate: 15 },
    headers: requestHeaders,
  })
    .then(readJson)
    .catch((error) => console.log("User info fetch error: " + error));

  if (!player) return notFound();

  const scores: ScoreModel[] | undefined = await fetch(
    `${ApiBase}/players/${id}/scores`,
    {
      next: { revalidate: 15 },
      headers: requestHeaders,
    },
  )
    .then(readJson)
    .catch((error) => console.log("User scores fetch error: " + error));

  const recentScores: ScoreModel[] | undefined = await fetch(
    `${ApiBase}/players/${id}/scores/recent`,
    {
      next: { revalidate: 15 },
      headers: requestHeaders,
    },
  )
    .then(readJson)
    .catch((error) => console.log("User recent scores fetch error: " + error));

  return (
    <>
      <Card className="bg-default-100 dark:bg-default-50">
        <Card.Content className="flex flex-row items-center bg-content1 rounded-large">
          <div className="flex flex-auto content-center truncate">
            <Avatar className="min-w-10 w-10 h-10 md:w-14 md:h-14 rounded-full">
              <Avatar.Image
                alt={player.username ?? ""}
                src={`https://a.ppy.sh/${player.id}`}
              />
            </Avatar>
            <Spacer x={2} />
            <div className="flex gap-1">
              <Link href={`/leaderboard?country=${player.countryCode}&page=1`}>
                <Flag country={player.countryCode} width={25} />
              </Link>
              <Link
                isExternal
                className="text-primary-500 text-md md:text-2xl"
                href={`https://osu.ppy.sh/users/${player.id}`}
                size="lg"
              >
                {player.username}
              </Link>
            </div>
          </div>
          <div className="flex flex-col flex-none">
            <p className="text-md md:text-xl text-right">
              {player.totalPp?.toFixed(2)}pp
            </p>
            <p className="text-sm md:text-md text-default-400 text-right">
              {player.totalAccuracy?.toFixed(2)}%
            </p>
          </div>
          <div className="flex flex-col flex-none px-2 md:px-5 justify-center items-center">
            <p className="text-2xl md:text-3xl font-semibold text-primary-400">
              #{player.rank ?? <>-</>}
            </p>
            <Link
              className="text-xs md:text-xs text-default-500"
              href={`/leaderboard?country=${player.countryCode}`}
            >
              #{player.countryRank ?? <>-</>} {player.countryCode}
            </Link>
          </div>
        </Card.Content>
        <Card.Footer className="pl-4 pr-5 pb-1">
          <div className="flex grow items-start self-start text-sm">
            Submitted scores:
            <Spacer x={1} />
            <p className="font-bold">{player.playcount}</p>
          </div>
          <div className="flex flex-row gap-1 md:gap-3 justify-end">
            <div className="flex flex-col gap-2">
              <Chip className="justify-center border-2 border-pink-500/50 min-h-6 h-6 max-h-6 min-w-12 w-12 max-w-12 rounded-large text-sm font-normal">
                SS
              </Chip>
              <p className="text-sm">{player.countSS}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Chip className="justify-center border-2 border-blue-500/50 min-h-6 h-6 max-h-6 min-w-12 w-12 max-w-12 rounded-large text-sm font-normal">
                S
              </Chip>
              <p className="text-sm">{player.countS}</p>
            </div>
            <div className="flex flex-col gap-2">
              <Chip className="justify-center border-2 border-green-500/50 min-h-6 h-6 max-h-6 min-w-12 w-12 max-w-12 rounded-large text-sm font-normal">
                A
              </Chip>
              <p className="text-sm">{player.countA}</p>
            </div>
          </div>
        </Card.Footer>
      </Card>
      <Spacer y={4} />
      <ScoresContainer scores={scores} />
      <Spacer y={4} />
      <Card>
        <Card.Content className="h-48">
          <PlaycountChart playcountsPerMonth={player.playcountsPerMonth} />
        </Card.Content>
        <Card.Content>
          {recentScores?.map((row: ScoreModel) => {
            row.user = player;

            return (
              <Fragment key={row.id}>
                <Score simple score={row} showPlayer={false} />
                <Spacer y={1} />
              </Fragment>
            );
          })}
        </Card.Content>
      </Card>
    </>
  );
}
