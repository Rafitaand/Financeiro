import cors from 'cors';
import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';

const app = express();
app.use(express.json()); // API aceita JSON

app.use(cors({
  origin: 'http://localhost:4200',   // URL do Angular
  methods: ['GET','POST','PUT','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type','Authorization'],
  credentials: false
}));

// Conexão com MongoDB
// String de conexão: lê de process.env.mongodb_uri ou usa padrão local
// Banco de dados: 'financeiro'
const MONGODB_URI = process.env.mongodb_uri || 'mongodb://localhost:27017/financeiro';

mongoose.connect(MONGODB_URI, { dbName: 'financeiro' })
  .then(() => {
    console.log('✅ Conectado ao MongoDB com sucesso!');
    console.log(`📊 Banco de dados: ${MONGODB_URI}`);
    console.log(`📁 Database: financeiro`);
  })
  .catch(err => {
    console.error('❌ Erro na conexão com MongoDB:', err.message);
    console.log('\n💡 Verifique se:');
    console.log('   1. O MongoDB está instalado e rodando');
    console.log('   2. A string de conexão está correta no arquivo .env');
    console.log('   3. O MongoDB está acessível em mongodb://localhost:27017');
    console.log(`\n🔗 String de conexão usada: ${MONGODB_URI}`);
  });

// Schema: define estrutura do documento Movimentacao no MongoDB
const movimentacaoSchema = new mongoose.Schema({
  tipo: {
    type: String,
    enum: ['receita', 'despesa'], // Apenas receita ou despesa
    required: true
  },
  valor: {
    type: Number,
    required: true,
    min: 0 // Valor não pode ser negativo
  },
  categoria: {
    type: String,
    required: true,
    trim: true
  },
  data: {
    type: String,
    required: true
  },
  descricao: {
    type: String,
    default: '' // Opcional, padrão é string vazia
  }
}, { 
  collection: 'movimentacoes', // Nome da coleção no MongoDB
  timestamps: true // Adiciona createdAt e updatedAt automaticamente
});

// Model: cria modelo para coleção 'movimentacoes' no MongoDB
const Movimentacao = mongoose.model('Movimentacao', movimentacaoSchema, 'movimentacoes');

// Rota inicial: verifica se API está funcionando
app.get('/', (req, res) => res.json({ 
  msg: 'API de Movimentações Financeiras rodando',
  status: 'online',
  endpoints: {
    'GET /movimentacoes': 'Lista todas as movimentações',
    'GET /movimentacoes/:id': 'Busca movimentação por ID',
    'POST /movimentacoes': 'Cria nova movimentação',
    'PUT /movimentacoes/:id': 'Atualiza movimentação',
    'DELETE /movimentacoes/:id': 'Remove movimentação'
  }
}));

// GET /movimentacoes - Lista todas as movimentações
app.get('/movimentacoes', async (req, res) => {
  try {
    const movimentacoes = await Movimentacao.find().sort({ data: -1 }); // Ordena por data (mais recente primeiro)
    res.json(movimentacoes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /movimentacoes/:id - Busca uma movimentação por ID
app.get('/movimentacoes/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const movimentacao = await Movimentacao.findById(req.params.id);
    if (!movimentacao) {
      return res.status(404).json({ error: 'Movimentação não encontrada' });
    }
    res.json(movimentacao);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /movimentacoes - Cria nova movimentação
app.post('/movimentacoes', async (req, res) => {
  try {
    const movimentacao = await Movimentacao.create(req.body);
    res.status(201).json(movimentacao);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PUT /movimentacoes/:id - Atualiza movimentação existente
app.put('/movimentacoes/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const movimentacao = await Movimentacao.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // new: true retorna documento atualizado
    );
    if (!movimentacao) {
      return res.status(404).json({ error: 'Movimentação não encontrada' });
    }
    res.json(movimentacao);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /movimentacoes/:id - Remove movimentação
app.delete('/movimentacoes/:id', async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: 'ID inválido' });
    }
    const movimentacao = await Movimentacao.findByIdAndDelete(req.params.id);
    if (!movimentacao) {
      return res.status(404).json({ error: 'Movimentação não encontrada' });
    }
    res.status(204).send(); // 204 No Content - sucesso sem retorno
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Iniciar servidor na porta especificada
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
  console.log(`📡 Aguardando requisições...`);
});