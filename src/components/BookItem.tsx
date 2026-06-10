import React from 'react';
import { Livro } from '../types/book';

interface BookItemProps {
  libro: Livro;
  onDelete: (id: string) => void;
  onToggleStatus: (libro: Livro) => void; // Função que vem lá do App.tsx
}

export default function BookItem({ libro, onDelete, onToggleStatus }: BookItemProps) {
  return (
    <div style={{
      backgroundColor: '#1e293b',
      padding: '20px',
      borderRadius: '12px',
      border: '1px solid #334155',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      gap: '12px'
    }}>
      <div>
        <h3 style={{ margin: '0 0 4px 0', fontSize: '1.25rem', color: '#fff' }}>{libro.title}</h3>
        <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.95rem' }}>Por: {libro.author}</p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px' }}>
        {/* 🟢 O BOTÃO AGORA DISPARA O ONTOGGLESTATUS AO RECEBER O CLIQUE */}
        <button
          type="button"
          onClick={() => onToggleStatus(libro)}
          style={{
            padding: '8px 14px',
            borderRadius: '6px',
            border: 'none',
            backgroundColor: libro.status === 'Lido' ? 'rgba(74, 222, 128, 0.15)' : 'rgba(248, 113, 113, 0.15)',
            color: libro.status === 'Lido' ? '#4ade80' : '#f87171',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '0.85rem',
            transition: 'background-color 0.2s'
          }}
        >
          {libro.status === 'Lido' ? '📖 Lido' : '⏳ Não lido'}
        </button>

        <button
          type="button"
          onClick={() => libro._id && onDelete(libro._id)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.2rem' }}
          title="Remover exemplar"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}