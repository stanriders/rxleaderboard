"use client";
import { FC, useState } from "react";
import { Label, Switch, Table } from "@heroui/react";
import { formatDistance } from "date-fns";

import { ScoreModel, UserModel } from "@/api/types";
import { User } from "@/components/user";
import { Mod } from "@/components/mod";
import { Tooltip } from "@/components/tooltip";

type Props = { scores: ScoreModel[] };

// this stupid thing exists because of the nextui bug that makes tables not work in ssr
export const BeatmapPageTable: FC<Props> = (props) => {
  const [showAll, setShowAll] = useState(false);
  let index = 0;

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
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Beatmap scores">
            <Table.Header>
              <Table.Column aria-label="Rank" className="w-[45px]" />
              <Table.Column
                aria-label="Grade"
                className="w-[45px] text-center"
              />
              <Table.Column className="w-[75px] text-center">
                Score
              </Table.Column>
              <Table.Column isRowHeader>Player</Table.Column>
              <Table.Column className="w-[75px] text-center">
                Combo
              </Table.Column>
              <Table.Column className="w-[65px] text-center">300</Table.Column>
              <Table.Column className="w-[65px] text-center">100</Table.Column>
              <Table.Column className="w-[65px] text-center">50</Table.Column>
              <Table.Column className="w-[65px] text-center">
                Misses
              </Table.Column>
              <Table.Column className="text-end">Mods</Table.Column>
              <Table.Column className="w-[85px] text-center">
                Accuracy
              </Table.Column>
              <Table.Column className="w-[100px] text-center">PP</Table.Column>
              <Table.Column className="w-[140px] text-center">
                Date
              </Table.Column>
            </Table.Header>
            <Table.Body>
              {props.scores
                .filter((row: ScoreModel) => {
                  return !(!showAll && !row.isBest);
                })
                .map((row: ScoreModel) => {
                  if (row.isBest) {
                    index++;
                  }

                  return (
                    <Table.Row
                      key={row.id}
                      className={
                        row.isBest
                          ? "opacity-100"
                          : "opacity-30 hover:opacity-70"
                      }
                      id={row.id}
                    >
                      <Table.Cell className="text-default-500 text-center">
                        {row.isBest ? <>#{index}</> : <>-</>}
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        {row.grade}
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-500">{row.totalScore}</p>
                      </Table.Cell>
                      <Table.Cell>
                        <User user={row.user as UserModel} />
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-500">{row.combo}x</p>
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-400">{row.count300}</p>
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-400">{row.count100}</p>
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-400">{row.count50}</p>
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-400">{row.countMiss}</p>
                      </Table.Cell>
                      <Table.Cell className="text-end">
                        <p className="text-default-500">
                          {row.mods?.map((m) => (
                            <Mod key={m} mod={m} />
                          ))}
                        </p>
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-500">
                          {(row.accuracy * 100)?.toFixed(2) ?? <>-</>}%
                        </p>
                      </Table.Cell>
                      <Table.Cell className="text-center text-primary-400 font-semibold">
                        {row.pp === null ? "-" : row.pp?.toFixed(1)}
                      </Table.Cell>
                      <Table.Cell className="text-center text-default-500 text-xs">
                        <Tooltip content={new Date(row.date).toLocaleString()}>
                          {formatDistance(new Date(row.date), new Date(), {
                            addSuffix: true,
                          })}
                        </Tooltip>
                      </Table.Cell>
                    </Table.Row>
                  );
                })}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
      </Table>
    </>
  );
};
