"use client";
import { useQuery } from "@tanstack/react-query";
import { fetchItemDetail } from "@/lib/api";
import { Item } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import ItemDetail from "@/components/Detail";

interface DetailPageProps {
  params: { id: string };
}

export default function DetailPage({ params }: DetailPageProps) {
  const { id } = params;

  const { data: item, isLoading, error } = useQuery<Item, Error>({
    queryKey: ["item", id],
    queryFn: () => fetchItemDetail(id),
  });

  return (
    <div className="w-[2024px] h-[600px] p-4 justify-center">
      {isLoading && <Skeleton className="h-96 w-full rounded-lg" />}
      {error && (
        <p className="text-red-500 text-center">Error loading item: {error.message}</p>
      )}
      {item && <ItemDetail item={item} />}
    </div>
  );
}
