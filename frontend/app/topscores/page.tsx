import { Metadata } from "next";
import { Fragment } from "react";
import { headers } from "next/headers";

import { Score } from "@/components/score";
import { Spacer } from "@/components/spacer";
import { ScoreModel } from "@/api/types";
import { ApiBase } from "@/api/address";

export const metadata: Metadata = {
  title: "Top scores",
};

export default async function TopscoresPage() {
  // its uncached just to make this page build dynamically to not fail if building without backend
  const request = await fetch(`${ApiBase}/scores`, {
    cache: "no-store",
    headers: Object.fromEntries(await headers()),
  }).catch((error) => console.log(`Topscores fetch failed, ${error}`));

  if (!request?.ok) return <>Error</>;

  const scores: ScoreModel[] = await request.json();

  if (!scores) return <>Error</>;

  return (
    <>
      {scores.map((row, index) => (
        <Fragment key={row.id}>
          <Score rank={index + 1} score={row} showPlayer={true} />
          <Spacer y={1} />
        </Fragment>
      ))}
    </>
  );
}
