export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  createdAt: number;
  updatedAt: number;
  published: boolean;
  tags: string[];
}
