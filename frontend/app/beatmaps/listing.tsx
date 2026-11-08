"use client";
import { Input, Spinner } from "@heroui/react";
import { useEffect, useState } from "react";
import useSWR from "swr";

import { BeatmapCard } from "./beatmap-card";

import { ApiBaseClientside } from "@/api/address";
import { readJson } from "@/api/response";
import { BeatmapsResponse, ListingBeatmap } from "@/api/types";
import { Pagination } from "@/components/pagination";
import { Spacer } from "@/components/spacer";

const fetcher = (url: any) =>
  fetch(url)
    .then(readJson)
    .catch((error) => console.log("Beatmap listing fetch error: " + error));

export default function BeatmapListing() {
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    if (search == debouncedSearch) return;

    const timeoutId = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [search, 500]);

  let address = `${ApiBaseClientside}/beatmaps?page=${page}`;

  if (debouncedSearch != "") {
    address += `&search=${encodeURIComponent(debouncedSearch)}`;
  }
  const { data, error } = useSWR(address, fetcher);
  const response = data as BeatmapsResponse;

  if (error) return <div>Failed to load</div>;

  if (data) {
    const pages = Math.max(1, Math.ceil((data.total ?? 0) / 30));

    if (totalPages != pages) setTotalPages(pages);
  }

  return (
    <>
      <div className="w-full flex justify-end">
        <Input
          aria-label="Search beatmap"
          className="md:mx-4 w-full max-w-52 h-12 px-2 rounded-lg text-sm font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20"
          disabled={!data}
          placeholder="Search beatmap..."
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>
      {data ? (
        <>
          <Spacer y={4} />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {response.beatmaps?.map((row: ListingBeatmap) => (
              <BeatmapCard key={row.id} beatmap={row} />
            ))}
          </div>
          <Spacer y={4} />
        </>
      ) : (
        <>
          <Spacer y={16} />
          <div className="flex justify-center">
            <Spinner aria-label="Loading..." color="accent" size="xl" />
          </div>
          <Spacer y={16} />
        </>
      )}
      <div className="flex w-full justify-center">
        <Pagination
          isDisabled={!data}
          page={page}
          total={totalPages}
          onChange={setPage}
        />
      </div>
    </>
  );
}
