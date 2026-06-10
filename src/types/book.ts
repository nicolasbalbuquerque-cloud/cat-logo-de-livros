export type BookStatus = 'Lido' | 'Não lido';

export interface Livro {
  _id?: string;
  title: string;
  author: string;
  status: BookStatus;
}