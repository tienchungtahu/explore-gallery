"use client";
import { Item } from "@/types";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { fetchItems } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";

interface CardProps {
  item: Item;
}

export default function ItemDetail({ item }: CardProps) {
  if (!item) return null;
  const router = useRouter();

  const handleClick = (id: string) => {
    router.push(`/item/${id}`);
  };

  const category = item.category || "";
  const { data: allItems = [], isLoading } = useQuery<Item[], Error>({
    queryKey: ["items", category],
    queryFn: () => fetchItems(1),
  });

  const moreItems = useMemo(() => {
    return allItems.filter(
      (i) =>
        i.category?.toLowerCase() === category.toLowerCase() && i.id !== item.id
    );
  }, [allItems, category, item.id]);

  return (
    <div className="w-full justify-center">
      <Button variant="outline" className="mb-4" onClick={() => router.back()}>
        Back
      </Button>

      <Card className="max-w-3xl mx-auto">
        <CardHeader>
          <CardTitle>{item.title}</CardTitle>
          <CardDescription className="flex flex-wrap gap-2 mt-1">
            <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs">
              {item.category}
            </span>
            {item.tags?.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs"
              >
                {tag}
              </span>
            ))}
          </CardDescription>
          <CardAction className="flex items-center gap-4 mt-2">
            <Button variant="ghost">
              {item.likes} <Heart className="h-5 w-5" />
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent>
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover rounded-xl cursor-pointer"
            onClick={() => handleClick(item.id)}
          />
          <p className="mt-4 ml-1">{item.description}</p>
          <p className="text-zinc-400 mt-2">- {item.author} -</p>
        </CardContent>

        <CardFooter>
          <Button variant="default">Save</Button>
        </CardFooter>
      </Card>

      <p className="mt-6 mb-2 font-semibold text-lg">More from this category</p>
      {isLoading ? (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {Array(3)
            .fill(0)
            .map((_, i) => (
              <Skeleton key={i} className="h-40 w-full rounded-xl" />
            ))}
        </div>
      ) : moreItems.length === 0 ? (
        <p>No more items found</p>
      ) : (
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {moreItems.map((i) => (
            <Card
              key={i.id}
              className="cursor-pointer"
              onClick={() => handleClick(i.id)}
            >
              <CardHeader>
                <CardTitle className="text-base">{i.title}</CardTitle>
                <CardDescription>
                  <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs">
                    {i.category}
                  </span>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <img
                  src={i.image}
                  alt={i.title}
                  className="w-full h-full object-cover rounded"
                />
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
