export interface Item {
  id: string;
  title: string;
  image: string;
  category: string;
  tags?: string[];
  description: string;
  author: string;
  likes: number;
  createAt: string;
  isLiked?: boolean;
}