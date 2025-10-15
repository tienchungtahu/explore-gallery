"use client";
import * as React from "react";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { ModeToggle } from "@/components/mode-toggle";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Search } from "lucide-react";

interface MenuProps {
  category: string;
  setCategory: (value: string) => void;
  sort?: string;
  setSort?: (value: string) => void;
  search: string;
  setSearch: (value: string) => void;
}

export function Menu({
  category,
  setCategory,
  sort,
  setSort,
  search,
  setSearch,
}: MenuProps) {
  const categories = [
    "All",
    "Art",
    "Portrait",
    "Nature",
    "Abstract",
    "Animals",
    "Minimal",
    "Travel",
    "Architecture",
    "Street",
  ];
  const sorts = ["All", "latest", "trending"];
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "f" && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <div className="flex justify-center mt-4 z-50">
      <ModeToggle />

      <NavigationMenu>
        <NavigationMenuList className="flex justify-center space-x-4">
          <NavigationMenuItem>
            <NavigationMenuTrigger>Home</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="flex flex-2">
                <ul className="flex gap-2 p-3 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <li>
                    <div className="mb-2 text-lg font-medium">
                      Your favorite image library
                    </div>
                    <p className="text-muted-foreground text-sm leading-tight">
                      All your favorite img and some more that you may likes
                      similar to your favorite.
                    </p>
                  </li>
                  <Button className="dark:bg-white dark:text-zinc-700 absolute bottom-5 left-100">
                    Go View
                  </Button>
                </ul>
                <div className="grid grid-cols-2 gap-2 p-3 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  {categories.map((cat) => (
                    <Button
                      key={cat}
                      variant={category === cat ? "default" : "outline"}
                      onClick={() => setCategory(cat === "All" ? "" : cat)}
                    >
                      {cat}
                    </Button>
                  ))}
                </div>
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Sort</NavigationMenuTrigger>
            <NavigationMenuContent>
              <div className="flex justify-center gap-3 md:w-[200px] lg:w-[300px] lg:grid-cols-[.75fr_1fr]">
                {sorts.map((s) => (
                  <Button
                    key={s}
                    variant={sort === s ? "default" : "outline"}
                    onClick={() => setSort && setSort(s)}
                  >
                    {s}
                  </Button>
                ))}
              </div>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <Link href="/create">Create</Link>
            </NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
        <div className="relative w-[300px] ml-5">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 dark:text-zinc-400" />
          <input
            type="text"
            ref={searchInputRef}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="w-full pl-8 pr-14 py-2 rounded-md 
               bg-zinc-100 dark:bg-zinc-700/50 
               text-zinc-900 dark:text-zinc-100 
               placeholder:text-zinc-500 dark:placeholder:text-zinc-400 
               focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
          <kbd className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
            <span className="text-xs">Ctrl</span>F
          </kbd>
        </div>
      </NavigationMenu>
    </div>
  );
}
