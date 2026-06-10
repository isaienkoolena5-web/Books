export default interface Book {
  id: number;
  title: string;
  author: string;
  price: number;
  publishedYear: number;
}

export type BookCreateInput = Omit<Book, 'id'>;