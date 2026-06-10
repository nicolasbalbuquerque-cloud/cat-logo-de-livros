import React, { useState } from 'react';
import { BookStatus } from '../types/book';

interface BookFormProps {
  onAddBook: (title: string, author: string, status: BookStatus) => void;
}

export default function BookForm({ onAddBook }: BookFormProps) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [status, setStatus] = useState<BookStatus>('Não lido');

  // 🔥 CORREÇÃO: Tipagem estrita do formulário para impedir o reload da página
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Impede o navegador de quebrar a requisição
    
    // Validação de segurança para não enviar campos vazios
    if (!title.trim() || !author.trim()) {
      alert('Por favor, preencha o título e o autor!');
      return;
    }

    // Dispara a função que foi passada pelo App.tsx
    onAddBook(title, author, status);

    // Limpa os campos do formulário após o cadastro
    setTitle('');
    setAuthor('');
    setStatus('Não lido');
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '30px' }}>
      <input
        type="text"
        placeholder="Título do Livro"
        value={title}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff', outline: 'none' }}
      />
      
      <input
        type="text"
        placeholder="Autor"
        value={author}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff', outline: 'none' }}
      />
      
      <select
        value={status}
        onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setStatus(e.target.value as BookStatus)}
        style={{ padding: '12px', borderRadius: '8px', border: '1px solid #334155', backgroundColor: '#1e293b', color: '#fff', outline: 'none' }}
      >
        <option value="Não lido">Não lido</option>
        <option value="Lido">Lido</option>
      </select>
      
      <button 
        type="submit" 
        style={{ padding: '14px', background: '#38bdf8', color: '#0f172a', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
      >
        Cadastrar Livro
      </button>
    </form>
  );
}