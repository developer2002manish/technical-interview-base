export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Tag {
  id: number;
  name: string;
}

export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  category: Category;       
  tags: Tag[];
}
