"use client";

import { FC } from "react";
import { Pagination as HeroPagination } from "@heroui/react";

type Props = {
  isDisabled?: boolean;
  page: number;
  total: number;
  onChange: (page: number) => void;
};

const ELLIPSIS = "ellipsis";

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

// current page with one neighbour on each side, plus the first and last page
const getItems = (page: number, total: number) => {
  if (total <= 7) return range(1, total);

  const left = Math.max(page - 1, 1);
  const right = Math.min(page + 1, total - 1);

  if (left <= 3) return [...range(1, 5), ELLIPSIS, total];
  if (right >= total - 2) return [1, ELLIPSIS, ...range(total - 4, total)];

  return [1, ELLIPSIS, ...range(left, right), ELLIPSIS, total];
};

export const Pagination: FC<Props> = ({
  isDisabled,
  page,
  total,
  onChange,
}) => (
  <HeroPagination className="w-auto justify-center">
    <HeroPagination.Content>
      <HeroPagination.Item>
        <HeroPagination.Previous
          aria-label="Previous page"
          isDisabled={isDisabled || page <= 1}
          onPress={() => onChange(page - 1)}
        >
          <HeroPagination.PreviousIcon />
        </HeroPagination.Previous>
      </HeroPagination.Item>
      {getItems(page, total).map((item, index) =>
        item === ELLIPSIS ? (
          <HeroPagination.Item key={`${ELLIPSIS}-${index}`}>
            <HeroPagination.Ellipsis />
          </HeroPagination.Item>
        ) : (
          <HeroPagination.Item key={item}>
            <HeroPagination.Link
              aria-current={item === page ? "page" : undefined}
              aria-label={`Page ${item}`}
              isActive={item === page}
              isDisabled={isDisabled}
              onPress={() => onChange(item as number)}
            >
              {item}
            </HeroPagination.Link>
          </HeroPagination.Item>
        ),
      )}
      <HeroPagination.Item>
        <HeroPagination.Next
          aria-label="Next page"
          isDisabled={isDisabled || page >= total}
          onPress={() => onChange(page + 1)}
        >
          <HeroPagination.NextIcon />
        </HeroPagination.Next>
      </HeroPagination.Item>
    </HeroPagination.Content>
  </HeroPagination>
);
