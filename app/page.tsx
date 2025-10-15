"use client";

import { useEffect, useMemo, useState } from "react";
import { useDebounce } from "@/hooks/useDebounce";
import { useInView } from "react-intersection-observer";
import Card from "@/components/Card";
import { fetchItems } from "@/lib/api";
import { useInfiniteQuery } from "@tanstack/react-query";
import { Item } from "@/types";
import { Menu } from "@/components/Menu";
import { Skeleton } from "@/components/ui/skeleton";

export default function ExplorePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const { ref, inView } = useInView();

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading } =
    useInfiniteQuery<Item[], Error>({
      queryKey: ["items"],
      queryFn: ({ pageParam = 1 }) => fetchItems(pageParam as number),
      getNextPageParam: (lastPage, allPages) =>
        lastPage.length > 0 ? allPages.length + 1 : undefined,
      initialPageParam: 1,
    });

  useEffect(() => {
    if (inView && hasNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, fetchNextPage]);

  const allItems: Item[] = useMemo(
    () => data?.pages.flatMap((page) => page) ?? [],
    [data]
  );

  const filteredItems = useMemo(() => {
    let items = [...allItems];

    if (category) {
      items = items.filter(
        (item) => item.category?.toLowerCase() === category.toLowerCase()
      );
    }

    if (debouncedSearch) {
      items = items.filter((item) =>
        item.title.toLowerCase().includes(debouncedSearch.toLowerCase())
      );
    }

    if (sort === "latest") {
      items.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
    } else if (sort === "trending") {
      items.sort((a, b) => b.likes - a.likes);
    }

    return items;
  }, [allItems, category, debouncedSearch, sort]);

  return (
    <div className="w-full align-middle">
      <div className="flex justify-center mb-4">
        <Menu
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          search={search}
          setSearch={setSearch}
        />
      </div>

      <div className="p-4">
        {isLoading && <Skeleton className="h-8 w-full mb-4" />}

        {filteredItems.length === 0 && !isLoading && <p>No items found</p>}

        <div className="grid gap-4 w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <Card key={item.id} item={item} />
          ))}
        </div>

        <div ref={ref} className="h-8 flex justify-center items-center">
          {isFetchingNextPage && <Skeleton className="h-6 w-1/2" />}
        </div>
      </div>
    </div>
  );
}
