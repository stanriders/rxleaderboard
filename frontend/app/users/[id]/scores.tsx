"use client";
import { FC, Fragment, useState } from "react";
import { Label, Switch } from "@heroui/react";

import { Score } from "@/components/score";
import { Spacer } from "@/components/spacer";
import { ScoreModel } from "@/api/types";

type Props = { scores: ScoreModel[] | null | undefined };

export const ScoresContainer: FC<Props> = (props) => {
  const [showAll, setShowAll] = useState(false);

  if (!props.scores) return <></>;

  const scores = props.scores ?? [];
  const shouldShowSwitch = props.scores.find((r) => !r.isBest) != null;

  return (
    <>
      {shouldShowSwitch ? (
        <div className="flex justify-end pb-4">
          <Switch isSelected={showAll} onChange={setShowAll}>
            <Switch.Content>
              <Switch.Control>
                <Switch.Thumb />
              </Switch.Control>
              <Label className="font-normal">Show all scores</Label>
            </Switch.Content>
          </Switch>
        </div>
      ) : (
        <></>
      )}

      {scores
        .filter((row: ScoreModel) => {
          return !(!showAll && !row.isBest);
        })
        .map((row: ScoreModel, index) => {
          return (
            <Fragment key={row.id}>
              <Score rank={index + 1} score={row} showPlayer={false} />
              <Spacer y={1} />
            </Fragment>
          );
        })}
    </>
  );
};
