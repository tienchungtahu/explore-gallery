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
import { useState } from "react";
import axios from "axios";

interface CardProps {
  item: Item;
}
export default function ItemCard({ item }: CardProps) {
  if (!item) return null;
  const router = useRouter();
  const [likes, setLikes] = useState(item.likes);
  const [liked, setLiked] = useState(item.isLiked || false);

  const handleClick = (id: string) => {
    router.push(`/item/${id}`);
  };

  const handleLike = async () => {
    if (liked) return;
    setLikes(likes + 1);
    setLiked(true);

    try {
      await axios.put(
        `https://68ed94b5df2025af78008d4a.mockapi.io/items/items/${item.id}`,
        { likes: likes + 1, isLiked: true }
      );
    } catch (err) {
      console.error("Failed to like:", err);
      setLikes(likes);
      setLiked(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>
          <span className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 text-xs">
            {item.category}
          </span>
          {item.tags?.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 gap-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs"
            >
              {tag}
            </span>
          ))}
        </CardDescription>
        <CardAction>
          <Button variant="ghost" onClick={handleLike}>
            {likes}{" "}
            <Heart
              className={`h-5 w-5 transition-colors ${
                liked ? "text-red-500 fill-red-500" : "text-gray-500"
              }`}
            />
          </Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-100 object-cover rounded-xl cursor-pointer"
          onClick={() => handleClick(item.id)}
        />
        <p className="mt-4 ml-1">{item.description}</p>
        <p className="text-zinc-400">- {item.author} -</p>
      </CardContent>
      <CardFooter>
        <Button variant="default">Save</Button>
      </CardFooter>
    </Card>
  );
}
