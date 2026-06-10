import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Livro, BookStatus } from './types/book';
import BookForm from './components/BookForm';
import BookList from './components/BookList';

// URL fornecida conectada diretamente ao recurso /livros
// 🟢 ATUALIZADO COM O SEU NOVO ENDPOINT DO PRINT:
const API_URL = 'https://crudcrud.com/api/9dbd133091294a22b39448637b613a61/livros';

export default function App() {
  const [books, setBooks] = useState<Livro[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // GET: Buscar livros do acervo ao iniciar
  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get<Livro[]>(API_URL);
      setBooks(response.data || []);
    } catch (error) {
      console.error('Erro ao buscar livros do acervo remoto:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // POST: Adicionar livro com fallback para garantir a renderização local
  const handleAddBook = async (title: string, author: string, status: BookStatus) => {
    // ID temporário baseado em timestamp para renderizar na tela imediatamente
    const livroLocal: Livro = {
      _id: String(Date.now()),
      title,
      author,
      status
    };

    // Adiciona o livro na tela de forma otimista
    setBooks((prev) => [...prev, livroLocal]);

    try {
      const payloadEnvio: Livro = { title, author, status };
      const response = await axios.post<Livro>(API_URL, payloadEnvio);
      
      // Substitui o livro temporário pelo livro oficial retornado pela API (com o _id correto)
      setBooks((prev) =>
        prev.map((b) => (b._id === livroLocal._id ? response.data : b))
      );
    } catch (error) {
      console.error('Erro de sincronização com a API CrudCrud:', error);
      // Mantém o livro local inserido na tela caso ocorra erro 404 de expiração
    }
  };

  // DELETE: Remover o exemplar por ID
  const handleDeleteBook = async (id: string) => {
    try {
      // Remove localmente primeiro para resposta instantânea na interface
      setBooks((prev) => prev.filter((b) => b._id !== id));
      await axios.delete(`${API_URL}/${id}`);
    } catch (error) {
      console.error('Erro ao remover exemplar do servidor remoto:', error);
    }
  };

  // PUT: Alternar status de leitura ("Lido" / "Não lido")
  const handleToggleStatus = async (libro: Livro) => {
    if (!libro._id) return;
    
    const novoStatus: BookStatus = libro.status === 'Lido' ? 'Não lido' : 'Lido';
    
    // Atualiza localmente para dar feedback imediato ao usuário
    setBooks((prev) =>
      prev.map((b) => (b._id === libro._id ? { ...b, status: novoStatus } : b))
    );

    try {
      // Remove o campo _id antes de enviar o payload (regra estrita do CrudCrud para PUT)
      const { _id, ...dadosAtualizados } = { ...libro, status: novoStatus };
      await axios.put(`${API_URL}/${libro._id}`, dadosAtualizados);
    } catch (error) {
      console.error('Erro ao atualizar status no servidor remoto:', error);
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', minHeight: '100vh', padding: '40px 20px' }}>
      <div style={{ 
        maxWidth: '800px', 
        width: '100%', 
        backgroundColor: '#0f172a', 
        padding: '30px', 
        borderRadius: '16px', 
        border: '1px solid #1e293b', 
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' 
      }}>
        <h1 style={{ textAlign: 'center', marginBottom: '8px', color: '#38bdf8', fontSize: '2.25rem', fontWeight: '800' }}>
          📚 Acervo Literário Digital
        </h1>
        <p style={{ textAlign: 'center', color: '#64748b', marginBottom: '30px', fontSize: '0.95rem' }}>
          Gerenciador de catálogo conectado ao CrudCrud API com TypeScript
        </p>

        <BookForm onAddBook={handleAddBook} />

        {loading ? (
          <p style={{ textAlign: 'center', color: '#38bdf8', padding: '20px' }}>Sincronizando banco de dados...</p>
        ) : (
          <BookList 
            books={books} 
            onDeleteBook={handleDeleteBook} 
            onToggleBookStatus={handleToggleStatus} 
          />
        )}
      </div>
    </div>
  );
}