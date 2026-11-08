import { headers } from "next/headers";
import { Card } from "@heroui/react";

import { StatsResponse } from "@/api/types";
import { ApiBase } from "@/api/address";
import { PlaycountChart } from "@/components/playcount-chart";
import { Spacer } from "@/components/spacer";

export default async function Stats() {
  const request = await fetch(`${ApiBase}/stats`, {
    cache: "no-store",
    headers: Object.fromEntries(await headers()),
  }).catch((error) => console.log(`Recent scores fetch failed, ${error}`));

  let response: StatsResponse | null | undefined;

  if (request?.ok) {
    response = await request.json();
  }

  return (
    <section className="flex flex-col items-center justify-center gap-1 py-6 md:py-8 px-4 text-xl">
      <div className="w-full lg:w-5/6">
        <Card>
          <Card.Content>
            <p className="text-sm text-default-500">
              {response?.usersTotal ?? 0} users
            </p>
            <p className="text-sm text-default-500">
              {response?.beatmapsTotal ?? 0} beatmap
            </p>
            <Spacer y={6} />
            <p className="text-sm text-default-500">
              {response?.scoresInAMonth ?? 0} scores submitted in the last 30
              days
            </p>
            <div className="h-48">
              <PlaycountChart
                showDate
                playcountsPerMonth={response?.playcountPerDay}
              />
            </div>
            <Spacer y={6} />
            <p className="text-sm text-default-500">
              {response?.scoresTotal ?? 0} scores
            </p>
            <div className="h-48">
              <PlaycountChart
                leftMargin={10}
                playcountsPerMonth={response?.playcountPerMonth}
              />
            </div>
          </Card.Content>
        </Card>
      </div>
    </section>
  );
}
