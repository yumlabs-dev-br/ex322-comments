const express = require('express');
const app = express();
app.use(express.json());

// API de produtos existente — adicione comentários
const produtos = [
  { id: 1, nome: 'Notebook Dell', preco: 3500, categoria: 'eletronicos' },
  { id: 2, nome: 'Mouse Logitech', preco: 150, categoria: 'eletronicos' },
];

// Rotas existentes — não modifique
app.get('/produtos', (req, res) => res.json(produtos));
app.get('/produtos/:id', (req, res) => {
  const p = produtos.find(p => p.id === +req.params.id);
  if (!p) return res.status(404).json({ erro: 'Não encontrado' });
  res.json(p);
});

// TODO: adicionar entidade Comentario {id, produtoId, usuarioId, texto, nota (1-5), createdAt}
// POST /produtos/:id/comentarios — criar comentário (body: {usuarioId, texto, nota})
// GET /produtos/:id/comentarios — listar comentários do produto
// DELETE /comentarios/:id — remover comentário
// GET /produtos/:id deve incluir notaMedia (média das notas) e totalComentarios

app.listen(3000);
