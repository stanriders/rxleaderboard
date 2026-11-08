"use client";
import { Input, ListBox, Select, Skeleton, Table } from "@heroui/react";
import { FC, useEffect, useState } from "react";
import useSWR from "swr";
import { useSearchParams } from "next/navigation";

import { Flag } from "@/components/flag";
import { ApiBaseClientside } from "@/api/address";
import { readJson } from "@/api/response";
import { Pagination } from "@/components/pagination";
import { Spacer } from "@/components/spacer";
import { User } from "@/components/user";
import { UserModel } from "@/api/types";

const fetcher = (url: any) =>
  fetch(url)
    .then(readJson)
    .catch((error) => console.log("Leaderboard fetch error: " + error));

// the native history api keeps useSearchParams in sync without a server round trip
const setUrlParams = (
  changes: Record<string, string>,
  method: "pushState" | "replaceState" = "pushState",
) => {
  const params = new URLSearchParams(window.location.search);

  for (const [key, value] of Object.entries(changes)) {
    if (value) params.set(key, value);
    else params.delete(key);
  }

  window.history[method](null, "", `?${params.toString()}`);
};

type Props = { countries: string[] | undefined };

export const LeaderboardTable: FC<Props> = (props) => {
  const searchParams = useSearchParams();

  // the url is the source of truth, so links and back/forward navigation update the table
  const page = Math.max(1, Math.floor(Number(searchParams.get("page"))) || 1);
  const country = searchParams.get("country") ?? "";
  const urlSearch = searchParams.get("search") ?? "";

  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState(urlSearch);
  const [syncedSearch, setSyncedSearch] = useState(urlSearch);
  const [writtenSearch, setWrittenSearch] = useState(urlSearch);

  // only follow url changes that didn't come from the debounce below, to not overwrite newer typing
  if (urlSearch !== syncedSearch) {
    setSyncedSearch(urlSearch);

    if (urlSearch !== writtenSearch) {
      setSearch(urlSearch);
      setWrittenSearch(urlSearch);
    }
  }

  const countries = ["—"].concat(props.countries ? props.countries : []);

  useEffect(() => {
    if (search == urlSearch) return;

    const timeoutId = setTimeout(() => {
      setWrittenSearch(search);
      setUrlParams({ search, page: "1" }, "replaceState");
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search, urlSearch]);

  const handleCountrySelectionChange = (key: unknown) => {
    setUrlParams({
      country: key == null || key == "—" ? "" : String(key),
      page: "1",
    });
  };

  let address = `${ApiBaseClientside}/players?page=${page}`;

  if (urlSearch != "") {
    address += `&search=${encodeURIComponent(urlSearch)}`;
  }
  if (country != "" && country != "—") {
    address += `&countryCode=${country}`;
  }
  const { data, error } = useSWR(address, fetcher);

  const placeholderRows = Array.from(Array(25), (_, i) => (
    <Table.Row key={i} id={`placeholder-${i}`}>
      <Table.Cell>
        <Skeleton className="h-6 rounded-md" />
      </Table.Cell>
      <Table.Cell>
        <Skeleton className="h-6 rounded-md" />
      </Table.Cell>
      <Table.Cell>
        <Skeleton className="h-6 rounded-md" />
      </Table.Cell>
      <Table.Cell>
        <Skeleton className="h-6 rounded-md" />
      </Table.Cell>
    </Table.Row>
  ));

  if (error) return <div>Failed to load</div>;

  if (data) {
    const pages = Math.max(1, Math.ceil((data.total ?? 0) / 50));

    if (totalPages != pages) setTotalPages(pages);
  }

  const offset = (page - 1) * 50;
  let players = data?.players;

  return (
    <>
      <div className="w-full flex gap-2">
        <div className="w-full flex justify-start">
          <Select
            aria-label="Country"
            className="md:ml-4 w-full max-w-52"
            isDisabled={!data}
            placeholder="Select a country"
            value={country || null}
            onChange={handleCountrySelectionChange}
          >
            <Select.Trigger className="h-12 w-full flex-col items-start justify-center gap-0 py-1 rounded-lg text-start">
              <span aria-hidden="true" className="text-xs text-default-600">
                Country
              </span>
              <Select.Value className="text-sm" />
              <Select.Indicator className="absolute end-3 top-1/2 -translate-y-1/2" />
            </Select.Trigger>
            <Select.Popover>
              <ListBox>
                {countries.map((country) => (
                  <ListBox.Item key={country} id={country} textValue={country}>
                    <div className="flex flex-row items-center">
                      {country != "—" ? (
                        <>
                          <Flag country={country} width={18} />
                          <Spacer x={1} y={0} />
                        </>
                      ) : (
                        <></>
                      )}
                      {country}
                    </div>
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        </div>
        <Input
          aria-label="Search player"
          className="md:mr-4 w-full max-w-52 px-2 rounded-lg text-sm font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20"
          placeholder="Search player..."
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      <Spacer y={2} />
      <Table>
        <Table.ScrollContainer>
          <Table.Content aria-label="Leaderboard">
            <Table.Header>
              <Table.Column aria-label="Rank" className="w-[55px]" />
              <Table.Column isRowHeader>Username</Table.Column>
              <Table.Column className="text-center">Accuracy</Table.Column>
              <Table.Column className="text-center">PP</Table.Column>
            </Table.Header>
            <Table.Body>
              {data
                ? players.map((row: UserModel, index: number) => (
                    <Table.Row key={row.id} id={row.id}>
                      <Table.Cell className="text-default-500">
                        #{offset + index + 1}
                      </Table.Cell>
                      <Table.Cell>
                        <User user={row} />
                      </Table.Cell>
                      <Table.Cell className="text-center">
                        <p className="text-default-500">
                          {row.totalAccuracy === null
                            ? "-"
                            : row.totalAccuracy?.toFixed(2)}
                          %
                        </p>
                      </Table.Cell>
                      <Table.Cell className="text-center text-primary-400 font-semibold">
                        {row.totalPp === null ? "-" : row.totalPp?.toFixed(0)}
                      </Table.Cell>
                    </Table.Row>
                  ))
                : placeholderRows}
            </Table.Body>
          </Table.Content>
        </Table.ScrollContainer>
        <Table.Footer>
          <Pagination
            isDisabled={!data}
            page={page}
            total={totalPages}
            onChange={(value) => setUrlParams({ page: String(value) })}
          />
        </Table.Footer>
      </Table>
    </>
  );
};
