export interface Book {
  id: number;
  title: string;
  author: string;
  year: number;
}

export interface CreateBookRequest {
  title: string;
  author: string;
  year: number;
}