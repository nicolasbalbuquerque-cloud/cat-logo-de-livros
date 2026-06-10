import React from 'react';
import { Livro } from '../types/book';
import BookItem from './BookItem';

interface BookListProps {
  books: Livro[];
  onDeleteBook: (id: string) => void;
  onToggleBookStatus: (libro: Livro) => void;
}

export default function BookList({ books, onDeleteBook, onToggleBookStatus }: BookListProps) {
  if (books.length === 0) {
    return <p style={{ textAlign: 'center', color: '#64748b', padding: '20px' }}>Nenhum livro registrado no acervo.</p>;
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '20px' }}>
      {books.map((b) => (
        <BookItem 
          key={b._id} 
          libro={b} 
          onDelete={onDeleteBook} 
          onToggleStatus={onToggleBookStatus}
        />
      ))}
    </div>
  );
}