"use client";

import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { z } from "zod";
import axios from "axios";

const itemSchema = z.object({
  title: z.string().min(1, "Title is required"),
  image: z.string().url("Invalid URL"),
  category: z.string().min(1, "Category is required"),
  tags: z.string().optional(),
  description: z.string().optional(),
  author: z.string().min(1, "Author is required"),
});

type ItemForm = z.infer<typeof itemSchema>;

export default function CreatePage() {
  const router = useRouter();
  const [open, setOpen] = useState(true);
  const [form, setForm] = useState<ItemForm>({
    title: "",
    image: "",
    category: "",
    tags: "",
    description: "",
    author: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ItemForm, string>>>(
    {}
  );

  const handleOpenChange = (value: boolean, id?: string) => {
    setOpen(value);
    if (!value && id) router.push(`/item/${id}`);
  };

  const handleChange = (key: keyof ItemForm, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const handleSubmit = async () => {
    const parseResult = itemSchema.safeParse(form);
    if (!parseResult.success) {
      const fieldErrors: Partial<Record<keyof ItemForm, string>> = {};
      parseResult.error.issues.forEach((err) => {
        const key = err.path[0] as keyof ItemForm;
        fieldErrors[key] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }

    try {
      const { title, image, category, tags, description, author } = parseResult.data;
      const newItem = {
        title,
        image,
        category,
        tags: tags ? tags.split(",").map((t) => t.trim()) : [],
        description,
        author,
        likes: 0,
        isLiked: false,
        createdAt: new Date().toISOString(),
      };

      const response = await axios.post(process.env.NEXT_PUBLIC_MOCKAPI_URL!, newItem);
      const createdId = response.data.id;
      handleOpenChange(false, createdId);
    } catch (error) {
      console.error("Error creating item:", error);
    }
  };

  const categories = [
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

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="bg-white text-black p-4 overflow-hidden">
        <DialogHeader className="pt-8 px-6">
          <DialogTitle className="text-xl text-left">
            Create new Image
          </DialogTitle>
        </DialogHeader>

        <div className="p-6 space-y-3">
          <div className="flex items-center gap-x-2">
            <Label className="w-24 text-sm text-zinc-500 text-right">
              Title:
            </Label>
            <Input
              value={form.title}
              onChange={(e) => handleChange("title", e.target.value)}
              placeholder="Enter title"
            />
          </div>
          {errors.title && (
            <p className="text-red-500 text-xs text-right">{errors.title}</p>
          )}

          <div className="flex items-center gap-x-2">
            <Label className="w-24 text-sm text-zinc-500 text-right">
              Image URL:
            </Label>
            <Input
              value={form.image}
              onChange={(e) => handleChange("image", e.target.value)}
              placeholder="https://..."
            />
          </div>
          {errors.image && (
            <p className="text-red-500 text-xs text-right">{errors.image}</p>
          )}

          <div className="flex items-center">
            <Label className="w-24 text-sm text-zinc-500 text-right">
              Category:
            </Label>
            <select
              className="flex-1 rounded-md border border-zinc-300 px-1 py-1"
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
            >
              <option value="">Select category</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          {errors.category && (
            <p className="text-red-500 text-xs text-right">{errors.category}</p>
          )}

          <div className="flex items-center gap-x-2">
            <Label className="w-24 text-sm text-zinc-500 text-right">
              Tags:
            </Label>
            <Input
              value={form.tags}
              onChange={(e) => handleChange("tags", e.target.value)}
              placeholder="comma separated (e.g. art, sunset, nature)"
            />
          </div>

          <div className="flex items-center gap-x-2">
            <Label className="w-24 text-sm text-zinc-500 text-right">
              Description:
            </Label>
            <Input
              value={form.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Short description"
            />
          </div>

          <div className="flex items-center gap-x-2">
            <Label className="w-24 text-sm text-zinc-500 text-right">
              Author:
            </Label>
            <Input
              value={form.author}
              onChange={(e) => handleChange("author", e.target.value)}
              placeholder="Your name"
            />
          </div>
          {errors.author && (
            <p className="text-red-500 text-xs text-right">{errors.author}</p>
          )}
        </div>

        <DialogFooter>
          <Button onClick={handleSubmit}>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
