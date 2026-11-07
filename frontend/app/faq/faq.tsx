"use client";
import { Accordion, Card } from "@heroui/react";
import { FC, ReactNode } from "react";

import { AllowedModsResponse } from "@/api/types";
import { Link } from "@/components/link";

type Props = {
  modsResponse: AllowedModsResponse | undefined;
  ppVersionResponse: string | undefined;
};

type ItemProps = { children: ReactNode; id: string; title: string };

const FaqItem: FC<ItemProps> = ({ children, id, title }) => (
  <Accordion.Item id={id}>
    <Accordion.Heading>
      <Accordion.Trigger>
        {title}
        <Accordion.Indicator />
      </Accordion.Trigger>
    </Accordion.Heading>
    <Accordion.Panel>
      <Accordion.Body>{children}</Accordion.Body>
    </Accordion.Panel>
  </Accordion.Item>
);

// this stupid thing exists because of the nextui bug that makes accordions not work in ssr
export const FAQ: FC<Props> = (props) => {
  return (
    <>
      <Card>
        <Card.Content>
          <Accordion>
            <FaqItem id="1" title="How can I submit a score?">
              <span className="text-sm">
                All RX scores should submit automatically, with a maximum delay
                of ~2 minutes.
              </span>
            </FaqItem>
            <FaqItem id="2" title="How did my score not submit?">
              <span className="text-sm">
                Not every mod and/or mod setting combination is allowed.
                <br />
                {props.modsResponse ? (
                  <>
                    Allowed mods:{" "}
                    <span className="text-default-500">
                      {props.modsResponse.mods?.join(", ")}
                    </span>
                    <br />
                    Allowed mod settings:{" "}
                    <span className="text-default-500">
                      {props.modsResponse.modSettings?.join(", ")}
                    </span>
                  </>
                ) : (
                  <></>
                )}
              </span>
            </FaqItem>
            <FaqItem id="3" title="Where are those pp values coming from?">
              <span className="text-sm">
                Website uses{" "}
                <Link
                  isExternal
                  href="https://github.com/ppy/osu/blob/47aa2c2bfc57d1cba893d2a78a538cf739ae8329/osu.Game.Rulesets.Osu/Difficulty/OsuDifficultyCalculator.cs#L60"
                  size="sm"
                >
                  official
                </Link>{" "}
                <Link
                  isExternal
                  href="https://github.com/ppy/osu/blob/47aa2c2bfc57d1cba893d2a78a538cf739ae8329/osu.Game.Rulesets.Osu/Difficulty/OsuPerformanceCalculator.cs#L99"
                  size="sm"
                >
                  pp system
                </Link>
                .{" "}
                {props.ppVersionResponse ? (
                  <>Current version is {props.ppVersionResponse}.</>
                ) : (
                  <></>
                )}
              </span>
            </FaqItem>
            <FaqItem id="4" title="I have some other question!">
              <span className="text-sm">
                Join the{" "}
                <Link isExternal href="https://discord.gg/p5zqFpBUc2" size="sm">
                  Discord server
                </Link>{" "}
                and ask it in the #questions channel
              </span>
            </FaqItem>
          </Accordion>
        </Card.Content>
      </Card>
    </>
  );
};
